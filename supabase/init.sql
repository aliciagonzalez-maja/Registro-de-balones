-- Enable pgcrypto for gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Table: ball_delivery_records
-- Stores records of ball deliveries linked to online order folios.
-- Each record tracks the folio, customer, collaborator, and store.
CREATE TABLE IF NOT EXISTS ball_delivery_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),        -- Unique identifier
  folio TEXT NOT NULL UNIQUE,                            -- Online order folio number
  customer_name TEXT NOT NULL,                           -- Customer name
  collaborator_name TEXT NOT NULL,                       -- Collaborator who processed the delivery
  store_name TEXT NOT NULL,                              -- Store identifier (typically an email)
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),         -- Record creation timestamp
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()          -- Record last update timestamp
);

CREATE INDEX IF NOT EXISTS idx_ball_delivery_records_folio
  ON ball_delivery_records (folio);

CREATE INDEX IF NOT EXISTS idx_ball_delivery_records_store_name
  ON ball_delivery_records (store_name);

-- Auto-update the updated_at column on row modification
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_ball_delivery_records_updated_at
  ON ball_delivery_records;

CREATE TRIGGER set_ball_delivery_records_updated_at
  BEFORE UPDATE ON ball_delivery_records
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ═══════════════════════════════════════════════════════════════
-- Row-Level Security (RLS)
-- ═══════════════════════════════════════════════════════════════

ALTER TABLE ball_delivery_records ENABLE ROW LEVEL SECURITY;

-- Policy: authenticated users can SELECT only records from their own store
DROP POLICY IF EXISTS user_select_own_store ON ball_delivery_records;
CREATE POLICY user_select_own_store ON ball_delivery_records
  FOR SELECT
  TO authenticated
  USING (store_name = auth.jwt() ->> 'email');

-- Policy: authenticated users can INSERT records only for their own store
DROP POLICY IF EXISTS user_insert_own_store ON ball_delivery_records;
CREATE POLICY user_insert_own_store ON ball_delivery_records
  FOR INSERT
  TO authenticated
  WITH CHECK (store_name = auth.jwt() ->> 'email');

-- Policy: authenticated users can UPDATE only records from their own store
DROP POLICY IF EXISTS user_update_own_store ON ball_delivery_records;
CREATE POLICY user_update_own_store ON ball_delivery_records
  FOR UPDATE
  TO authenticated
  USING (store_name = auth.jwt() ->> 'email')
  WITH CHECK (store_name = auth.jwt() ->> 'email');

-- Policy: service_role can bypass RLS for admin operations
DROP POLICY IF EXISTS service_role_all ON ball_delivery_records;
CREATE POLICY service_role_all ON ball_delivery_records
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- NOTE: Do not insert seed data in production. This file is for schema only.
