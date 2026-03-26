-- Enable extension for UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ENUM type
CREATE TYPE user_status AS ENUM ('active', 'inactive', 'banned');

--------------------------------------------------
-- 1. USERS
--------------------------------------------------
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    status user_status DEFAULT 'active',
    age INTEGER CHECK (age >= 0),
    balance NUMERIC(10,2) DEFAULT 0.00,
    is_verified BOOLEAN DEFAULT FALSE,
    preferences JSONB DEFAULT '{}'::jsonb,
    tags TEXT[], -- array field
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_status ON users(status);

--------------------------------------------------
-- 2. PROFILES (one-to-one with users)
--------------------------------------------------
CREATE TABLE profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    full_name TEXT,
    bio TEXT,
    birth_date DATE,
    website TEXT,
    location POINT, -- geometric type
    metadata JSONB,
    updated_at TIMESTAMP DEFAULT now()
);

--------------------------------------------------
-- 3. POSTS (one-to-many: users -> posts)
--------------------------------------------------
CREATE TABLE posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    rating REAL CHECK (rating >= 0 AND rating <= 5),
    is_published BOOLEAN DEFAULT FALSE,
    published_at TIMESTAMP,
    view_count BIGINT DEFAULT 0,
    extra_data JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE INDEX idx_posts_user_id ON posts(user_id);
CREATE INDEX idx_posts_published ON posts(is_published, published_at);

--------------------------------------------------
-- 4. TAGS
--------------------------------------------------
CREATE TABLE tags (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT now()
);

--------------------------------------------------
-- 5. POST_TAGS (many-to-many: posts <-> tags)
--------------------------------------------------
CREATE TABLE post_tags (
    post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
    tag_id UUID REFERENCES tags(id) ON DELETE CASCADE,
    assigned_at TIMESTAMP DEFAULT now(),
    PRIMARY KEY (post_id, tag_id)
);

CREATE INDEX idx_post_tags_tag_id ON post_tags(tag_id);

--------------------------------------------------
-- EXTRA: Partial index example
--------------------------------------------------
CREATE INDEX idx_posts_published_only 
ON posts(published_at)
WHERE is_published = TRUE;