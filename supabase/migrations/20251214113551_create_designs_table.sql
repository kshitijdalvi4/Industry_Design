/*
  # Create Designs Storage Schema

  1. New Tables
    - `designs`
      - `id` (uuid, primary key) - Unique identifier for each design
      - `name` (text) - Name of the design
      - `description` (text, nullable) - Optional description
      - `shape_type` (text) - Type of shape (superformula, naca_airfoil, bezier_surface)
      - `parameters` (jsonb) - JSON object storing all shape parameters
      - `thumbnail` (text, nullable) - Base64 encoded thumbnail preview
      - `created_at` (timestamptz) - Creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp
      - `user_id` (uuid, nullable) - User who created the design (for future auth)

  2. Security
    - Enable RLS on `designs` table
    - Add policy for public read access (since auth is not implemented yet)
    - Add policy for public write access (will be restricted when auth is added)
*/

CREATE TABLE IF NOT EXISTS designs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT 'Untitled Design',
  description text,
  shape_type text NOT NULL,
  parameters jsonb NOT NULL DEFAULT '{}'::jsonb,
  thumbnail text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  user_id uuid
);

ALTER TABLE designs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to designs"
  ON designs
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert of designs"
  ON designs
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public update of designs"
  ON designs
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete of designs"
  ON designs
  FOR DELETE
  TO anon
  USING (true);

CREATE INDEX IF NOT EXISTS idx_designs_shape_type ON designs(shape_type);
CREATE INDEX IF NOT EXISTS idx_designs_created_at ON designs(created_at DESC);
