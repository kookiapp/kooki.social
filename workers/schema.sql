-- Kooki Waitlist Database Schema
-- For Cloudflare D1

CREATE TABLE IF NOT EXISTS waitlist (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  name TEXT,
  type TEXT DEFAULT 'buyer' CHECK(type IN ('buyer', 'seller', 'both')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  ip_address TEXT,
  user_agent TEXT
);

-- Index for faster email lookups
CREATE INDEX IF NOT EXISTS idx_waitlist_email ON waitlist(email);

-- Index for sorting by creation date
CREATE INDEX IF NOT EXISTS idx_waitlist_created ON waitlist(created_at DESC);

-- Index for filtering by type
CREATE INDEX IF NOT EXISTS idx_waitlist_type ON waitlist(type);

