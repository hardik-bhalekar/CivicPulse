-- ENUMs
CREATE TYPE user_role AS ENUM ('citizen', 'officer', 'admin');
CREATE TYPE issue_status AS ENUM (
  'created',
  'classified',
  'pending_verification',
  'verified',
  'assigned',
  'in_progress',
  'manual_review',
  'resolved',
  'closed',
  'rejected',
  'duplicate',
  'escalated'
);
CREATE TYPE verification_vote AS ENUM ('valid', 'invalid', 'resolved');
CREATE TYPE risk_level AS ENUM ('low', 'medium', 'high', 'critical');
-- USERS TABLE
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  hashed_password TEXT NOT NULL,
  full_name TEXT NOT NULL,
  role user_role DEFAULT 'citizen',
  trust_score INTEGER DEFAULT 0,
  total_reports INTEGER DEFAULT 0,
  total_verifications INTEGER DEFAULT 0,
  avatar_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
-- ENABLE RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
-- POLICIES
CREATE POLICY "Users can view their own profile" ON users FOR
SELECT USING (auth.uid() = id);
CREATE POLICY "Admins have full access to users" ON users FOR ALL USING (
  (
    SELECT role
    FROM users
    WHERE id = auth.uid()
  ) = 'admin'
);
-- DEPARTMENTS TABLE
CREATE TABLE departments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  code TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
-- ISSUES TABLE
CREATE TABLE issues (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  issue_code TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT,
  severity INTEGER,
  priority_score NUMERIC,
  risk_level risk_level,
  ai_confidence FLOAT,
  ai_reasoning TEXT,
  latitude FLOAT NOT NULL,
  longitude FLOAT NOT NULL,
  ward TEXT,
  zone TEXT,
  district TEXT,
  department_id UUID REFERENCES departments(id),
  sla_deadline TIMESTAMP,
  routing_reason TEXT,
  verification_score FLOAT DEFAULT 0.0,
  verification_threshold FLOAT,
  verification_reason TEXT,
  resolution_confidence FLOAT,
  resolution_reasoning TEXT,
  status issue_status DEFAULT 'created',
  created_by UUID REFERENCES users(id),
  duplicate_of UUID REFERENCES issues(id),
  verification_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
-- ISSUE MEDIA TABLE
CREATE TABLE issue_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  issue_id UUID REFERENCES issues(id) ON DELETE CASCADE,
  media_url TEXT NOT NULL,
  media_type TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- ISSUE VERIFICATIONS TABLE
CREATE TABLE issue_verifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  issue_id UUID REFERENCES issues(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  ip_address TEXT,
  vote_type verification_vote NOT NULL,
  weight FLOAT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(issue_id, user_id),
  UNIQUE(issue_id, ip_address)
);

-- RLS FOR ISSUES
ALTER TABLE issues ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Citizens can create issues" ON issues FOR
INSERT WITH CHECK (auth.uid() = created_by);
CREATE POLICY "Anyone can view issues" ON issues FOR
SELECT USING (true);