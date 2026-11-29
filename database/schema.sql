-- ====================================================================
-- LOCALHUB TUNISIE — SCHEMA POSTGRESQL (SUPABASE)
-- Architecture Répartie / Multi-Vendeurs E-Commerce
-- ====================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. SUPPRESSION DES TABLES EXISTANTES (Ordre respectant les clés étrangères)
DROP TABLE IF EXISTS wishlist CASCADE;
DROP TABLE IF EXISTS reviews CASCADE;
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS order_items CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS cart_items CASCADE;
DROP TABLE IF EXISTS carts CASCADE;
DROP TABLE IF EXISTS stock CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS categories CASCADE;
DROP TABLE IF EXISTS stores CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- ====================================================================
-- TABLE 1: USERS (Utilisateurs: Clients, Vendeurs/Artisans, Administrateurs)
-- ====================================================================
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'seller', 'admin')),
    phone VARCHAR(30),
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ====================================================================
-- TABLE 2: STORES (Ateliers & Boutiques des Artisans Tunisiens)
-- ====================================================================
CREATE TABLE stores (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    seller_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(150) NOT NULL,
    slug VARCHAR(150) UNIQUE NOT NULL,
    category VARCHAR(100) NOT NULL,
    location VARCHAR(150) NOT NULL,
    bio TEXT,
    badge VARCHAR(50) DEFAULT 'Artisan Certifié',
    rating NUMERIC(3, 2) DEFAULT 5.00,
    reviews_count INT DEFAULT 0,
    response_time VARCHAR(50) DEFAULT '< 1 h',
    avatar_url TEXT,
    banner_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ====================================================================
-- TABLE 3: CATEGORIES (Métiers d'art & Catégories de produits)
-- ====================================================================
CREATE TABLE categories (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    icon VARCHAR(50) DEFAULT 'Sparkles',
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ====================================================================
-- TABLE 4: PRODUCTS (Catalogue des Créations Artisanales en Dinars Tunisiens)
-- ====================================================================
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
    category_id VARCHAR(50) NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
    original_price NUMERIC(10, 2),
    discount VARCHAR(20),
    image_url TEXT NOT NULL,
    rating NUMERIC(3, 2) DEFAULT 5.00,
    reviews_count INT DEFAULT 0,
    features JSONB DEFAULT '[]'::jsonb,
    tags JSONB DEFAULT '[]'::jsonb,
    is_artisan_choice BOOLEAN DEFAULT false,
    is_best_seller BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ====================================================================
-- TABLE 5: STOCK (Gestion des stocks par produit et alertes de rupture)
-- ====================================================================
CREATE TABLE stock (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID UNIQUE NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    quantity INT NOT NULL DEFAULT 0 CHECK (quantity >= 0),
    low_stock_threshold INT DEFAULT 5,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ====================================================================
-- TABLE 6: CARTS (Paniers d'achats persistants)
-- ====================================================================
CREATE TABLE carts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    session_id VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    CONSTRAINT cart_owner_check CHECK (user_id IS NOT NULL OR session_id IS NOT NULL)
);

-- ====================================================================
-- TABLE 7: CART_ITEMS (Articles individuels dans le panier)
-- ====================================================================
CREATE TABLE cart_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    cart_id UUID NOT NULL REFERENCES carts(id) ON DELETE CASCADE,
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    quantity INT NOT NULL DEFAULT 1 CHECK (quantity > 0),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(cart_id, product_id)
);

-- ====================================================================
-- TABLE 8: ORDERS (Commandes multi-vendeurs en Dinar Tunisien DT)
-- ====================================================================
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_number VARCHAR(50) UNIQUE NOT NULL,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    total_amount NUMERIC(10, 2) NOT NULL,
    discount_amount NUMERIC(10, 2) DEFAULT 0.00,
    shipping_amount NUMERIC(10, 2) DEFAULT 7.00,
    tax_amount NUMERIC(10, 2) DEFAULT 1.00,
    payment_method VARCHAR(50) DEFAULT 'cod' CHECK (payment_method IN ('cod', 'card_gimtel', 'konnect')),
    shipping_name VARCHAR(150) NOT NULL,
    shipping_phone VARCHAR(30) NOT NULL,
    shipping_region VARCHAR(100) NOT NULL,
    shipping_address TEXT NOT NULL,
    status VARCHAR(30) DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ====================================================================
-- TABLE 9: ORDER_ITEMS (Articles de commande groupés par artisan/boutique)
-- ====================================================================
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE SET NULL,
    store_id UUID REFERENCES stores(id) ON DELETE SET NULL,
    product_title VARCHAR(255) NOT NULL,
    unit_price NUMERIC(10, 2) NOT NULL,
    quantity INT NOT NULL CHECK (quantity > 0),
    total_price NUMERIC(10, 2) NOT NULL,
    status VARCHAR(30) DEFAULT 'pending' CHECK (status IN ('pending', 'ready_for_pickup', 'shipped', 'delivered')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ====================================================================
-- TABLE 10: NOTIFICATIONS (Événements système & confirmations)
-- ====================================================================
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    store_id UUID REFERENCES stores(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL CHECK (type IN ('order_placed', 'order_status', 'stock_alert', 'welcome', 'seller_approved')),
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ====================================================================
-- TABLE 11: REVIEWS (Évaluations et avis clients par produit)
-- ====================================================================
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    customer_name VARCHAR(150) NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT NOT NULL,
    is_verified_purchase BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ====================================================================
-- TABLE 12: WISHLIST (Listes d'envies & coups de cœur des clients)
-- ====================================================================
CREATE TABLE wishlist (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, product_id)
);

-- ====================================================================
-- INDEXES POUR PERFORMANCE DES REQUETES & SERVICES
-- ====================================================================
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_store ON products(store_id);
CREATE INDEX idx_stock_product ON stock(product_id);
CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_order_items_store ON order_items(store_id);
CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_reviews_product ON reviews(product_id);
CREATE INDEX idx_wishlist_user ON wishlist(user_id);

-- ====================================================================
-- DONNEES DE DEMONSTRATION INITIALES (SEED DATA - ARTISANAT TUNISIEN)
-- ====================================================================

-- 1. Utilisateurs
INSERT INTO users (id, email, password_hash, full_name, role, phone) VALUES
('00000000-0000-0000-0000-000000000001', 'ayazouaghi370@gmail.com', '$2b$10$Z2qh.4Tbe/rWev5VjqosIu1JGfgBQK4dp.vXlMHIH4GuBG/y.q27S', 'Aya Zouaghi (Security Admin)', 'admin', '+216 98 000 000'),
('11111111-1111-1111-1111-111111111111', 'admin@localhub.tn', '$2a$10$vI8aWBnW3fID.ZQ4/ZO1G.q1qT0gqf7jAom0mO8Q6jA8R7c8wG2.e', 'Admin LocalHub Tunisie', 'admin', '+216 71 000 000'),
('22222222-2222-2222-2222-222222222221', 'fekhar@nabeul.tn', '$2a$10$vI8aWBnW3fID.ZQ4/ZO1G.q1qT0gqf7jAom0mO8Q6jA8R7c8wG2.e', 'Maître Ali Fekhari', 'seller', '+216 72 200 100'),
('22222222-2222-2222-2222-222222222222', 'margoum@djerba.tn', '$2a$10$vI8aWBnW3fID.ZQ4/ZO1G.q1qT0gqf7jAom0mO8Q6jA8R7c8wG2.e', 'Salma Ben Amor', 'seller', '+216 75 600 200'),
('33333333-3333-3333-3333-333333333333', 'client@tounes.tn', '$2a$10$vI8aWBnW3fID.ZQ4/ZO1G.q1qT0gqf7jAom0mO8Q6jA8R7c8wG2.e', 'Yassine Mansour', 'customer', '+216 98 123 456');

-- 2. Boutiques / Ateliers
INSERT INTO stores (id, seller_id, name, slug, category, location, bio, badge, rating, reviews_count) VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '22222222-2222-2222-2222-222222222221', 'Atelier Fekhar Nabeul', 'atelier-fekhar-nabeul', 'Céramique & Poterie Artisanale', 'Nabeul - Cité des Potiers', 'Poterie tournée à la main et céramiques émaillées aux nuances lavande et bleu de Nabeul.', 'Artisan Certifié', 4.96, 342),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '22222222-2222-2222-2222-222222222222', 'Dar El Margoum & Fouta', 'dar-el-margoum-fouta', 'Tissage Traditionnel & Laine', 'Djerba - Houmt Souk', 'Klim, margoum authentique et plaids en pure laine tissés sur métiers à tisser traditionnels.', 'Patrimoine Vivant', 4.93, 220);

-- 3. Catégories
INSERT INTO categories (id, name, slug, icon, image_url) VALUES
('ceramique', 'Céramique & Poterie Nabeul', 'ceramique-nabeul', 'Coffee', 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=400&q=80'),
('distillerie', 'Distillation, Zhar & Huiles', 'distillerie-zhar', 'Flower2', 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=400&q=80'),
('bijoux', 'Bijoux Berbères & Argent 925', 'bijoux-berberes', 'Gem', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=400&q=80'),
('tissage', 'Margoum & Tissage Artisanal', 'tissage-margoum', 'Shirt', 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=400&q=80'),
('terroir', 'Miels & Saveurs du Terroir', 'saveurs-terroir', 'Cookie', 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=400&q=80'),
('decoration', 'Cuivre & Déco Artisanale', 'cuivre-decoration', 'Home', 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=400&q=80');

-- 4. Produits
INSERT INTO products (id, store_id, category_id, title, description, price, original_price, discount, image_url, rating, reviews_count, is_artisan_choice, is_best_seller) VALUES
('p1111111-1111-1111-1111-111111111111', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'ceramique', 'Service à Café & Dripper en Céramique de Nabeul', 'Ensemble filtre à café et tasse artisanale en terre cuite de Nabeul émaillée aux reflets lavande.', 48.00, 65.00, '-26%', 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80', 4.90, 128, true, true),
('p2222222-2222-2222-2222-222222222222', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'tissage', 'Plaid & Jeté de Lit Traditionnel Tissé en Laine (Djerba)', 'Tissé main sur des métiers à tisser traditionnels djerbiens. Laine douce naturelle et coton respirant.', 76.00, 95.00, '-20%', 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80', 4.88, 81, false, true);

-- 5. Stocks
INSERT INTO stock (product_id, quantity, low_stock_threshold) VALUES
('p1111111-1111-1111-1111-111111111111', 25, 5),
('p2222222-2222-2222-2222-222222222222', 12, 3);
