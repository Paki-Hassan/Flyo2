/*
# Create bookings table for trip persistence

1. New Tables
- `bookings` — one row per completed booking submitted through checkout.
  - `id` (uuid, primary key) — internal identifier.
  - `reference` (text, unique, not null) — the human-readable booking reference shown to the customer (e.g. RHL-1A2B3C4D).
  - `offer_type` (text, not null) — 'hotel' or 'flight'.
  - `offer_id` (text, not null) — the supplier offer id that was booked.
  - `status` (text, not null) — 'confirmed' or 'pending'.
  - `total_price` (numeric, not null) — booking total as quoted.
  - `currency` (text, not null) — currency code of `total_price`.
  - `lead_traveler` (text, not null) — full name of the first traveler.
  - `travelers` (jsonb, not null) — the full traveler details submitted at checkout.
  - `contact_email` (text, not null) — contact email; used together with the reference to retrieve a booking.
  - `contact_phone` (text, not null) — contact phone number.
  - `special_requests` (text, nullable) — optional guest special requests.
  - `created_at` (timestamptz, default now()) — when the booking was placed.

2. Security
- Enable RLS on `bookings`.
- This app has no sign-in, so the anon-key frontend is the only client. Grant and allow SELECT/INSERT
  to `anon` and `authenticated`. Rows can only be READ by matching BOTH the booking reference AND the
  contact email submitted at checkout — bookings are private to whoever holds both. Anyone may INSERT
  a booking (that is what checkout does); there is no UPDATE or DELETE through the frontend.
*/

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text NOT NULL UNIQUE,
  offer_type text NOT NULL,
  offer_id text NOT NULL,
  status text NOT NULL,
  total_price numeric NOT NULL,
  currency text NOT NULL,
  lead_traveler text NOT NULL,
  travelers jsonb NOT NULL,
  contact_email text NOT NULL,
  contact_phone text NOT NULL,
  special_requests text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON bookings TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can insert a booking" ON bookings;
CREATE POLICY "Anyone can insert a booking"
ON bookings FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Read booking with reference and email" ON bookings;
CREATE POLICY "Read booking with reference and email"
ON bookings FOR SELECT
TO anon, authenticated
USING (
  reference = current_setting('request.header.x-booking-reference', true)
  AND lower(contact_email) = lower(coalesce(current_setting('request.header.x-booking-email', true), ''))
);
