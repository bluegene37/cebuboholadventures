-- Gene - Dec, 31, 2026: Supabase schema for Pure Lead Referral tracking, regional partner routing, and commission ledger
-- Target Organization: genexis.dev (krlqdiolldvlhnzaehpl), Region: ap-southeast-1 (Singapore)

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Admin email allowlist for /admin portal RLS
CREATE TABLE IF NOT EXISTS public.admin_users (
  email text PRIMARY KEY,
  display_name text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow authenticated admins to read own admin_users entry"
  ON public.admin_users
  FOR SELECT
  TO authenticated
  USING (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

-- Helper function checking whether current authenticated JWT belongs to an allowlisted admin
CREATE OR REPLACE FUNCTION public.is_genexis_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- 2. Regional ground partners and default referral commission rules
CREATE TABLE IF NOT EXISTS public.partners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  contact_person text NOT NULL DEFAULT '',
  islands text[] NOT NULL DEFAULT '{}',
  whatsapp_number text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  commission_type text NOT NULL DEFAULT 'percent'
    CHECK (commission_type IN ('percent', 'per_pax_php', 'flat_php')),
  commission_value numeric(12, 2) NOT NULL DEFAULT 10,
  is_active boolean NOT NULL DEFAULT true,
  notes text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.partners ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow Genexis admins full access to partners"
  ON public.partners
  FOR ALL
  TO authenticated
  USING (public.is_genexis_admin())
  WITH CHECK (public.is_genexis_admin());

-- 3. Captured traveler booking leads (forms, Trip Studio, and WhatsApp clicks)
CREATE TABLE IF NOT EXISTS public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code text NOT NULL UNIQUE,
  channel text NOT NULL DEFAULT 'email_form'
    CHECK (channel IN ('email_form', 'whatsapp_click', 'trip_studio', 'contact_form')),
  status text NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'dispatched', 'partner_confirmed', 'completed', 'commission_paid', 'cancelled')),
  tour_code text,
  tour_slug text,
  tour_title text NOT NULL DEFAULT 'General Tour Inquiry',
  variant_label text,
  islands text[] NOT NULL DEFAULT '{}',
  customer_name text NOT NULL DEFAULT 'Traveler',
  customer_email text,
  customer_phone text NOT NULL DEFAULT '',
  travel_date text,
  guests integer NOT NULL DEFAULT 2 CHECK (guests >= 1),
  pickup_location text,
  estimated_total_php numeric(12, 2),
  final_partner_total_php numeric(12, 2),
  assigned_partner_id uuid REFERENCES public.partners(id) ON DELETE SET NULL,
  assigned_partner_slug text,
  commission_type text NOT NULL DEFAULT 'percent'
    CHECK (commission_type IN ('percent', 'per_pax_php', 'flat_php')),
  commission_value numeric(12, 2) NOT NULL DEFAULT 10,
  expected_commission_php numeric(12, 2) NOT NULL DEFAULT 0,
  dispatched_at timestamptz,
  commission_paid_at timestamptz,
  review_requested_at timestamptz,
  customer_notes text,
  internal_notes text,
  source_path text,
  extra_fields jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_leads_status ON public.leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_partner_slug ON public.leads(assigned_partner_slug);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON public.leads(created_at DESC);

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow Genexis admins full access to leads"
  ON public.leads
  FOR ALL
  TO authenticated
  USING (public.is_genexis_admin())
  WITH CHECK (public.is_genexis_admin());

-- 4. Lead lifecycle audit trail
CREATE TABLE IF NOT EXISTS public.lead_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid NOT NULL REFERENCES public.leads(id) ON DELETE CASCADE,
  event_type text NOT NULL,
  actor_email text,
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_lead_events_lead_id ON public.lead_events(lead_id, created_at DESC);

ALTER TABLE public.lead_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow Genexis admins full access to lead_events"
  ON public.lead_events
  FOR ALL
  TO authenticated
  USING (public.is_genexis_admin())
  WITH CHECK (public.is_genexis_admin());

-- Automatic updated_at timestamp trigger
CREATE OR REPLACE FUNCTION public.touch_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_partners_updated_at ON public.partners;
CREATE TRIGGER trg_partners_updated_at
  BEFORE UPDATE ON public.partners
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

DROP TRIGGER IF EXISTS trg_leads_updated_at ON public.leads;
CREATE TRIGGER trg_leads_updated_at
  BEFORE UPDATE ON public.leads
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- Seed regional partner slots with placeholder contacts (configure real WhatsApp/emails inside /admin UI)
INSERT INTO public.partners (slug, name, contact_person, islands, whatsapp_number, email, commission_type, commission_value, is_active, notes)
VALUES
  ('cebu-bohol-adventure', 'Cebu Bohol Adventure', 'Ely & Rose', ARRAY['cebu', 'bohol', 'siquijor'], '', '', 'percent', 10, true, 'Primary private tour operations partner across Cebu, Bohol, and multi-island packages.'),
  ('es-happy-tours', 'E.S. Happy Tours and Transport Services', 'Ely', ARRAY['cebu', 'bohol'], '', '', 'percent', 10, true, 'DOT-accredited private van, SUV, and charter land transport partner.'),
  ('siquijor-ground-partner', 'Siquijor Island Ground Partner', 'Siquijor Coordinator', ARRAY['siquijor'], '', '', 'percent', 10, true, 'On-island private car and van partner for Siquijor coastal and waterfall loops.'),
  ('dumaguete-ground-partner', 'Dumaguete & Negros Ground Partner', 'Dumaguete Coordinator', ARRAY['negros'], '', '', 'percent', 10, true, 'Dumaguete-based private van and boat partner for Apo Island, Manjuyod/Bais, Valencia, and Sipalay.')
ON CONFLICT (slug) DO NOTHING;
