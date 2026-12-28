CREATE TABLE inventory_item (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    name VARCHAR(100) NOT NULL CHECK (TRIM(name) <> ''),
    quantity NUMERIC(15, 3) NOT NULL DEFAULT 1 
        CHECK (quantity >= 0),
        
    unit VARCHAR(30),
    location VARCHAR(80),

    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);