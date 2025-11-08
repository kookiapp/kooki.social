/**
 * Cloudflare Worker for Kooki Waitlist Signups
 * 
 * Features:
 * - Form validation
 * - Rate limiting (5 requests per IP per hour)
 * - Store in D1 database
 * - Send email notification via Resend
 * - CORS support
 */

interface Env {
  // D1 Database binding
  DB: D1Database;
  
  // KV for rate limiting
  RATE_LIMIT: KVNamespace;
  
  // Resend API key (optional)
  RESEND_API_KEY?: string;
  
  // Admin email for notifications
  ADMIN_EMAIL?: string;
}

interface WaitlistRequest {
  email: string;
  name?: string;
  type?: 'buyer' | 'seller' | 'both';
}

interface RateLimitData {
  count: number;
  resetAt: number;
}

// CORS headers - dynamically set based on origin
function getCorsHeaders(request: Request) {
  const origin = request.headers.get('Origin') || '';
  const allowedOrigins = [
    'http://localhost:4321',
    'https://kooki.social',
    'https://www.kooki.social',
    'https://kooki-social.pages.dev'
  ];
  
  const allowOrigin = allowedOrigins.some(allowed => origin.startsWith(allowed)) ? origin : allowedOrigins[1];
  
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Credentials': 'true',
    'Content-Type': 'application/json',
  };
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const corsHeaders = getCorsHeaders(request);
    
    // Handle CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: corsHeaders,
      });
    }

    // Only allow POST requests
    if (request.method !== 'POST') {
      return new Response(
        JSON.stringify({ error: 'Method not allowed' }),
        { 
          status: 405, 
          headers: corsHeaders,
        }
      );
    }

    try {
      // Get client IP for rate limiting
      const clientIP = request.headers.get('CF-Connecting-IP') || 'unknown';

      // Check rate limit
      const rateLimitResult = await checkRateLimit(env.RATE_LIMIT, clientIP);
      if (!rateLimitResult.allowed) {
        return new Response(
          JSON.stringify({ 
            error: 'Rate limit exceeded. Please try again later.',
            retryAfter: rateLimitResult.retryAfter,
          }),
          { 
            status: 429, 
            headers: {
              ...corsHeaders,
              'Retry-After': String(rateLimitResult.retryAfter),
            },
          }
        );
      }

      // Parse request body
      let data: WaitlistRequest;
      try {
        data = await request.json();
      } catch (error) {
        return new Response(
          JSON.stringify({ error: 'Invalid JSON' }),
          { status: 400, headers: corsHeaders }
        );
      }

      // Validate email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!data.email || !emailRegex.test(data.email)) {
        return new Response(
          JSON.stringify({ error: 'Please provide a valid email address' }),
          { status: 400, headers: corsHeaders }
        );
      }

      // Sanitize and normalize data
      const email = data.email.toLowerCase().trim();
      const name = data.name?.trim() || null;
      const type = data.type || 'buyer';

      // Check if email already exists
      const existing = await env.DB.prepare(
        'SELECT id FROM waitlist WHERE email = ?'
      ).bind(email).first();

      if (existing) {
        return new Response(
          JSON.stringify({ error: 'This email is already on the waitlist' }),
          { status: 409, headers: corsHeaders }
        );
      }

      // Store in D1 database
      await env.DB.prepare(
        `INSERT INTO waitlist (email, name, type, created_at) 
         VALUES (?, ?, ?, datetime('now'))`
      ).bind(email, name, type).run();

      // Send email notification (if Resend is configured)
      if (env.RESEND_API_KEY && env.ADMIN_EMAIL) {
        ctx.waitUntil(
          sendEmailNotification(env.RESEND_API_KEY, env.ADMIN_EMAIL, {
            email,
            name,
            type,
          }).catch((error) => {
            console.error('Email notification failed:', error);
          })
        );
      }

      return new Response(
        JSON.stringify({ 
          success: true,
          message: 'Successfully joined the waitlist!',
        }),
        { 
          status: 200, 
          headers: corsHeaders,
        }
      );

    } catch (error) {
      console.error('Worker error:', error);
      
      return new Response(
        JSON.stringify({ 
          error: 'An error occurred. Please try again later.',
        }),
        { 
          status: 500, 
          headers: corsHeaders,
        }
      );
    }
  },
};

/**
 * Rate limiting using Cloudflare KV
 * Allows 5 requests per IP per hour
 */
async function checkRateLimit(
  kv: KVNamespace, 
  clientIP: string
): Promise<{ allowed: boolean; retryAfter?: number }> {
  const key = `ratelimit:${clientIP}`;
  const now = Date.now();
  const oneHour = 60 * 60 * 1000; // 1 hour in milliseconds
  const maxRequests = 5;

  try {
    const existing = await kv.get<RateLimitData>(key, 'json');

    if (existing) {
      // Check if rate limit window has expired
      if (now > existing.resetAt) {
        // Reset the counter
        await kv.put(key, JSON.stringify({
          count: 1,
          resetAt: now + oneHour,
        }), { expirationTtl: 3600 }); // Expire after 1 hour
        return { allowed: true };
      }

      // Check if limit exceeded
      if (existing.count >= maxRequests) {
        const retryAfter = Math.ceil((existing.resetAt - now) / 1000);
        return { allowed: false, retryAfter };
      }

      // Increment counter
      await kv.put(key, JSON.stringify({
        count: existing.count + 1,
        resetAt: existing.resetAt,
      }), { expirationTtl: 3600 });
      return { allowed: true };
    }

    // First request from this IP
    await kv.put(key, JSON.stringify({
      count: 1,
      resetAt: now + oneHour,
    }), { expirationTtl: 3600 });
    return { allowed: true };

  } catch (error) {
    console.error('Rate limit check failed:', error);
    // Allow request if rate limiting fails (fail open)
    return { allowed: true };
  }
}

/**
 * Send email notification via Resend
 */
async function sendEmailNotification(
  apiKey: string,
  adminEmail: string,
  data: { email: string; name: string | null; type: string }
): Promise<void> {
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Kooki Waitlist <waitlist@mail.kooki.social>',
        to: [adminEmail],
        subject: '🎉 New Waitlist Signup - Kooki',
        html: `
          <h2>New Waitlist Signup</h2>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Name:</strong> ${data.name || 'Not provided'}</p>
          <p><strong>Type:</strong> ${data.type}</p>
          <p><strong>Time:</strong> ${new Date().toISOString()}</p>
        `,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Failed to send email notification:', response.status, errorText);
      throw new Error(`Resend API error: ${response.status}`);
    }
  } catch (error) {
    console.error('Email notification error:', error);
    // Don't re-throw - we don't want email failures to break the signup
  }
}

