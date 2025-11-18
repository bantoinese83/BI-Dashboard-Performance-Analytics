-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- User roles enum
CREATE TYPE user_role AS ENUM ('admin', 'analyst');

-- Campaigns table
CREATE TABLE campaigns (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  source VARCHAR(100) NOT NULL,
  sub_id VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Performance metrics table (aggregated daily/hourly)
CREATE TABLE performance_metrics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  campaign_id UUID REFERENCES campaigns(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  hour INTEGER, -- NULL for daily aggregates, 0-23 for hourly
  clicks INTEGER DEFAULT 0,
  conversions INTEGER DEFAULT 0,
  revenue DECIMAL(12, 2) DEFAULT 0,
  cost DECIMAL(12, 2) DEFAULT 0,
  leads INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(campaign_id, date, hour)
);

-- External API sync log
CREATE TABLE api_sync_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  source VARCHAR(100) NOT NULL,
  status VARCHAR(20) NOT NULL, -- 'success', 'error', 'partial'
  records_synced INTEGER DEFAULT 0,
  error_message TEXT,
  synced_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User profiles with roles
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email VARCHAR(255) NOT NULL,
  role user_role DEFAULT 'analyst',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_performance_campaign_date ON performance_metrics(campaign_id, date DESC);
CREATE INDEX idx_performance_date ON performance_metrics(date DESC);
CREATE INDEX idx_campaigns_source ON campaigns(source);
CREATE INDEX idx_campaigns_sub_id ON campaigns(sub_id);

-- RLS Policies
ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE performance_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE api_sync_log ENABLE ROW LEVEL SECURITY;

-- Admins can see everything
CREATE POLICY "Admins can view all campaigns" ON campaigns
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins can view all metrics" ON performance_metrics
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Analysts can view all data (read-only for now)
CREATE POLICY "Analysts can view campaigns" ON campaigns
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE id = auth.uid()
    )
  );

CREATE POLICY "Analysts can view metrics" ON performance_metrics
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE id = auth.uid()
    )
  );

-- Users can view their own profile
CREATE POLICY "Users can view own profile" ON user_profiles
  FOR SELECT USING (id = auth.uid());

-- Admins can view sync logs
CREATE POLICY "Admins can view sync logs" ON api_sync_log
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Function to calculate CTR (with secure search_path)
CREATE OR REPLACE FUNCTION calculate_ctr(clicks INTEGER, impressions INTEGER)
RETURNS DECIMAL(5, 4)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF impressions = 0 THEN
    RETURN 0;
  END IF;
  RETURN ROUND((clicks::DECIMAL / impressions::DECIMAL) * 100, 4);
END;
$$;

-- Function to calculate EPC (Earnings Per Click) (with secure search_path)
CREATE OR REPLACE FUNCTION calculate_epc(revenue DECIMAL, clicks INTEGER)
RETURNS DECIMAL(10, 4)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF clicks = 0 THEN
    RETURN 0;
  END IF;
  RETURN ROUND(revenue / clicks::DECIMAL, 4);
END;
$$;

-- Function to calculate ROI (with secure search_path)
CREATE OR REPLACE FUNCTION calculate_roi(revenue DECIMAL, cost DECIMAL)
RETURNS DECIMAL(10, 4)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF cost = 0 THEN
    RETURN 0;
  END IF;
  RETURN ROUND(((revenue - cost) / cost::DECIMAL) * 100, 4);
END;
$$;

-- View for aggregated KPIs (using SECURITY INVOKER for proper RLS)
CREATE OR REPLACE VIEW kpi_summary
WITH (security_invoker = true) AS
SELECT 
  pm.campaign_id,
  c.name as campaign_name,
  c.source,
  c.sub_id,
  pm.date,
  pm.hour,
  pm.clicks,
  pm.conversions,
  pm.revenue,
  pm.cost,
  pm.leads,
  CASE 
    WHEN pm.clicks > 0 THEN ROUND((pm.conversions::DECIMAL / pm.clicks::DECIMAL) * 100, 2)
    ELSE 0
  END as conversion_rate,
  CASE 
    WHEN pm.clicks > 0 THEN ROUND(pm.revenue / pm.clicks::DECIMAL, 4)
    ELSE 0
  END as epc,
  CASE 
    WHEN pm.cost > 0 THEN ROUND(((pm.revenue - pm.cost) / pm.cost::DECIMAL) * 100, 2)
    ELSE 0
  END as roi
FROM performance_metrics pm
JOIN campaigns c ON pm.campaign_id = c.id;

