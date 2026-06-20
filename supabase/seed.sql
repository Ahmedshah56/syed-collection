-- =========================================================
-- Syed Collection — optional sample data
-- Run this AFTER schema.sql if you want some demo products
-- to start with. You can edit/delete all of this later from
-- the Admin Dashboard. Image URLs are placeholders (Unsplash)
-- — swap them for your own product photos whenever you like.
-- =========================================================

insert into products (name, category, subcategory, price, old_price, image_url, badge, description, sizes, colors, stock_quantity, is_active) values

-- WOMEN
('Embroidered Lawn Suit', 'women', 'kurtas', 8500, 12000,
 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&h=800&fit=crop&q=80', 'Sale',
 'Premium lawn embroidered suit with intricate threadwork. Features delicate embroidery on neckline and sleeves. Includes matching dupatta.',
 ARRAY['Small','Medium','Large','X-Large'], ARRAY['#8B4513','#000000','#FFFFFF','#1E3A8A'], 40, true),

('Luxury Bridal Lehenga', 'women', 'formal', 45000, null,
 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop&q=80', 'New',
 'Stunning bridal lehenga with heavy embellishments and intricate zardozi work. Perfect for your special day.',
 ARRAY['Small','Medium','Large'], ARRAY['#8B0000','#DC143C','#FFD700'], 10, true),

('Designer Evening Gown', 'women', 'formal', 24500, 32000,
 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&h=800&fit=crop&q=80', 'Sale',
 'Elegant evening gown with flowing silhouette and delicate beadwork. Perfect for formal events and weddings.',
 ARRAY['Small','Medium','Large'], ARRAY['#8B0000','#000000','#C0C0C0'], 15, true),

('Premium Velvet Shawl', 'women', 'accessories', 6500, null,
 'https://images.unsplash.com/photo-1601762603339-fd61e28b698a?w=600&h=800&fit=crop&q=80', 'New',
 'Luxurious velvet shawl with delicate embroidery. Adds elegance to any outfit.',
 ARRAY['One Size'], ARRAY['#F5DEB3','#FAEBD7','#D2691E','#8B4513'], 25, true),

('Silk Palazzo Set', 'women', 'casual', 9500, null,
 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&h=800&fit=crop&q=80', 'New',
 'Contemporary silk palazzo set with modern prints. Comfortable and stylish for everyday wear.',
 ARRAY['Small','Medium','Large'], ARRAY['#FFFFFF','#F5F5DC','#FFE4E1'], 30, true),

('Chiffon Embroidered Dupatta', 'women', 'accessories', 3500, 4500,
 'https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=600&h=800&fit=crop&q=80', 'Sale',
 'Elegant chiffon dupatta with sequin embellishments. Perfect complement to any outfit.',
 ARRAY['One Size'], ARRAY['#FFB6C1','#DDA0DD','#87CEEB','#98FB98'], 35, true),

('Formal Trouser Suit', 'women', 'formal', 18500, null,
 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&h=800&fit=crop&q=80', 'New',
 'Professional trouser suit with modern tailoring. Perfect for office and formal occasions.',
 ARRAY['Small','Medium','Large','X-Large'], ARRAY['#000000','#2F4F4F','#696969'], 18, true),

('Designer Anarkali Dress', 'women', 'formal', 16500, null,
 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&h=800&fit=crop&q=80', 'New',
 'Elegant anarkali dress with intricate embroidery and flowing silhouette. Perfect for festive occasions.',
 ARRAY['Small','Medium','Large'], ARRAY['#800080','#FF1493','#4B0082'], 20, true),

('Silk Embroidered Stole', 'women', 'accessories', 4500, null,
 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&h=800&fit=crop&q=80', 'New',
 'Luxurious silk stole with delicate embroidery. Adds sophistication to any ensemble.',
 ARRAY['One Size'], ARRAY['#FF69B4','#DDA0DD','#98FB98','#FFD700'], 28, true),

('Printed Chiffon Saree', 'women', 'formal', 12500, 16000,
 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&h=800&fit=crop&q=80', 'Sale',
 'Elegant chiffon saree with modern prints. Lightweight and comfortable for all occasions.',
 ARRAY['One Size'], ARRAY['#FF1493','#9370DB','#20B2AA'], 22, true),

('Casual Linen Shirt', 'women', 'casual', 5500, null,
 'https://images.unsplash.com/photo-1562137369-1a1a0bc66744?w=600&h=800&fit=crop&q=80', 'New',
 'Comfortable linen shirt perfect for summer. Breathable fabric with relaxed fit.',
 ARRAY['Small','Medium','Large','X-Large'], ARRAY['#FFFFFF','#F5F5DC','#FFE4B5','#87CEEB'], 32, true),

('Embroidered Clutch Bag', 'women', 'accessories', 8500, 11000,
 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=800&fit=crop&q=80', 'Sale',
 'Elegant embroidered clutch with traditional motifs. Perfect accessory for formal occasions.',
 ARRAY['One Size'], ARRAY['#FFD700','#C0C0C0','#8B4513'], 16, true),

('Unstitched Khaddar Suit', 'women', 'unstitched', 6500, null,
 'https://images.unsplash.com/photo-1610652492335-ff5f4e06db7f?w=600&h=800&fit=crop&q=80', 'New',
 'Premium khaddar fabric perfect for winter. Warm and comfortable with beautiful prints.',
 ARRAY['3 Piece'], ARRAY['#8B4513','#A0522D','#D2691E'], 24, true),

-- MEN
('Luxury Formal Suit', 'men', 'formal', 18500, null,
 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop&q=80', 'New',
 'Tailored to perfection, this premium wool blend suit features a contemporary cut and exceptional finishing.',
 ARRAY['38','40','42','44','46'], ARRAY['#1a1a1a','#2F4F4F','#36454F'], 14, true),

('Classic Trench Coat', 'men', 'outerwear', 15500, null,
 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&h=800&fit=crop&q=80', 'New',
 'Timeless trench coat in premium cotton blend. Double-breasted design with adjustable belt.',
 ARRAY['Small','Medium','Large','X-Large'], ARRAY['#D2B48C','#000000','#708090'], 12, true),

('Casual Cotton Shirt', 'men', 'casual', 4500, null,
 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop&q=80', 'New',
 'Comfortable casual shirt in premium cotton. Modern fit with quality construction.',
 ARRAY['Small','Medium','Large','X-Large','XX-Large'], ARRAY['#87CEEB','#FFFFFF','#D3D3D3','#FFB6C1'], 40, true),

('Premium Denim Jacket', 'men', 'casual', 7500, 9500,
 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&h=800&fit=crop&q=80', 'Sale',
 'Classic denim jacket with modern detailing. Premium quality denim with a comfortable fit.',
 ARRAY['Small','Medium','Large','X-Large'], ARRAY['#4682B4','#000080','#36454F'], 20, true),

('Classic Formal Shirt', 'men', 'formal', 5500, null,
 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&h=800&fit=crop&q=80', 'New',
 'Crisp formal shirt with a tailored fit, perfect for the office or special occasions.',
 ARRAY['Small','Medium','Large','X-Large'], ARRAY['#FFFFFF','#87CEEB','#D3D3D3'], 35, true),

('Embroidered Kurta Shalwar', 'men', 'kurta', 6500, null,
 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&h=800&fit=crop&q=80', 'New',
 'Traditional kurta shalwar with subtle embroidery detail. Comfortable cotton blend fabric.',
 ARRAY['Small','Medium','Large','X-Large'], ARRAY['#FFFFFF','#000000','#8B4513'], 26, true),

('Wool Blend Waistcoat', 'men', 'formal', 8500, 11000,
 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop&q=80', 'Sale',
 'Sharp wool blend waistcoat to layer over your formal shirt for weddings and events.',
 ARRAY['Small','Medium','Large','X-Large'], ARRAY['#1a1a1a','#8B4513'], 15, true),

('Leather Belt & Wallet Set', 'men', 'accessories', 3500, null,
 'https://images.unsplash.com/photo-1601762603339-fd61e28b698a?w=600&h=800&fit=crop&q=80', 'New',
 'Genuine leather belt and wallet gift set. A practical finishing touch to any outfit.',
 ARRAY['One Size'], ARRAY['#000000','#8B4513'], 30, true);
