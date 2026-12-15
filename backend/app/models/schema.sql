CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "vector";

-- PRODUCTS CATALOG TABLE
CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(100),
    category VARCHAR(100) NOT NULL,
    price_inr NUMERIC(10, 2) NOT NULL,
    durability_rating NUMERIC(3, 1) CHECK (durability_rating >= 0 AND durability_rating <= 10),
    materials JSONB DEFAULT '[]',
    embodied_co2e_kg NUMERIC(10, 3) NOT NULL,
    repairability_score NUMERIC(3, 1) CHECK (repairability_score >= 0 AND repairability_score <= 10),
    second_hand_available BOOLEAN DEFAULT FALSE,
    raw_marketing_claims TEXT,
    embedding vector(1536),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- GREENCLAIM AUDITS TABLE
CREATE TABLE IF NOT EXISTS green_claim_audits (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    claim_text TEXT NOT NULL,
    is_verified BOOLEAN NOT NULL DEFAULT FALSE,
    verification_score NUMERIC(3, 1) CHECK (verification_score >= 0 AND verification_score <= 10),
    flagged_reasons JSONB DEFAULT '[]',
    evidence_summary TEXT,
    audited_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- CIRCULAR ALTERNATIVES TABLE (REUSE / REPAIR)
CREATE TABLE IF NOT EXISTS circular_alternatives (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category VARCHAR(100) NOT NULL,
    alternative_type VARCHAR(50) NOT NULL, -- 'repair', 'reuse', 'second_hand'
    title VARCHAR(255) NOT NULL,
    description TEXT,
    estimated_cost_inr NUMERIC(10, 2) DEFAULT 0.00,
    co2e_savings_kg NUMERIC(10, 3) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_price ON products(price_inr);
