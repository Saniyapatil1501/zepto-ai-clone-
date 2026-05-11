-- Drop tables if they exist
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS profiles;

-- Create profiles table (extends Supabase auth.users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create products table
CREATE TABLE products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  price INTEGER NOT NULL,
  mrp INTEGER NOT NULL,
  unit TEXT NOT NULL,
  img TEXT NOT NULL,
  rating NUMERIC(2,1) NOT NULL,
  reviews INTEGER NOT NULL,
  category TEXT NOT NULL,
  tag TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create orders table
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL,
  total_amount INTEGER NOT NULL,
  status TEXT DEFAULT 'Pending' NOT NULL,
  eta TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create order items table
CREATE TABLE order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE NOT NULL,
  product_id TEXT REFERENCES products(id) NOT NULL,
  quantity INTEGER NOT NULL,
  price INTEGER NOT NULL
);

-- Insert initial products
INSERT INTO products (id, name, brand, price, mrp, unit, img, rating, reviews, category, tag) VALUES
('p1', 'Cold Brew Coffee', 'BrewLab', 149, 199, '200ml', '☕', 4.7, 1240, 'Beverages', 'AI Pick'),
('p2', 'Avocado Pack', 'FreshFarms', 199, 249, '4 pcs', '🥑', 4.5, 890, 'Fruits', 'Trending'),
('p3', 'Dark Chocolate', 'CocoaNoir', 249, 299, '100g', '🍫', 4.9, 3120, 'Snacks', 'Best Seller'),
('p4', 'Greek Yogurt', 'PureWhite', 89, 109, '150g', '🥛', 4.6, 540, 'Dairy', NULL),
('p5', 'Sourdough Loaf', 'Crust&Co', 179, 199, '400g', '🍞', 4.8, 720, 'Bakery', 'Fresh'),
('p6', 'Organic Eggs', 'Hennery', 119, 139, '12 pcs', '🥚', 4.7, 2010, 'Dairy', NULL),
('p7', 'Almond Butter', 'NuttyCo', 449, 549, '250g', '🥜', 4.8, 410, 'Pantry', NULL),
('p8', 'Sparkling Water', 'Aqua+', 79, 99, '750ml', '💧', 4.4, 980, 'Beverages', NULL),
('p9', 'Strawberries', 'BerryGood', 159, 199, '250g', '🍓', 4.6, 670, 'Fruits', 'Flash Sale'),
('p10', 'Protein Bar', 'FuelMe', 99, 129, '60g', '🍫', 4.5, 1500, 'Snacks', NULL),
('p11', 'Banana Bunch', 'FreshFarms', 49, 69, '6 pcs', '🍌', 4.7, 3400, 'Fruits', NULL),
('p12', 'Cheddar Cheese', 'PureWhite', 269, 329, '200g', '🧀', 4.8, 920, 'Dairy', NULL);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Policies for profiles
CREATE POLICY "Users can view their own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- Policies for products (Public read)
CREATE POLICY "Products are viewable by everyone" ON products FOR SELECT USING (true);

-- Policies for orders
CREATE POLICY "Users can view their own orders" ON orders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own orders" ON orders FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Policies for order items
CREATE POLICY "Users can view their own order items" ON order_items FOR SELECT USING (
  EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid())
);
CREATE POLICY "Users can insert order items for their own orders" ON order_items FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid())
);

-- Trigger to create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
