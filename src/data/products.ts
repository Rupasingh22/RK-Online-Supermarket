import type { Product, CategoryId } from '../types';
import { BRANDS, CATEGORIES } from './categoriesAndBrands';

// Curated high quality authentic photographic image pools per category
const CATEGORY_IMAGES: Record<CategoryId, string[]> = {
  grocery: [
    'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80', // Rice
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80', // Wheat & Flour
    'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=600&q=80', // Spices
    'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80', // Cooking Oil
    'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=600&q=80', // Dry Fruits & Nuts
    'https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=600&q=80', // Basmati Rice
    'https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?auto=format&fit=crop&w=600&q=80', // Pantry assortment
    'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=600&q=80', // Grains
    'https://images.unsplash.com/photo-1596040033288-695029a17056?auto=format&fit=crop&w=600&q=80', // Masalas
    'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80', // Organic staples
  ],
  fruits: [
    'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80', // Crisp Apples
    'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=600&q=80', // Bananas
    'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=600&q=80', // Alphonso Mango
    'https://images.unsplash.com/photo-1582979512210-99b6a53386f9?auto=format&fit=crop&w=600&q=80', // Oranges & Citrus
    'https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=600&q=80', // Grapes
    'https://images.unsplash.com/photo-1541344999736-83eca272f6fc?auto=format&fit=crop&w=600&q=80', // Pomegranate
    'https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=600&q=80', // Kiwi
    'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80', // Berries
    'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80', // Watermelon
    'https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?auto=format&fit=crop&w=600&q=80', // Papaya
  ],
  vegetables: [
    'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80', // Potatoes
    'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=600&q=80', // Onions
    'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80', // Tomatoes
    'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80', // Spinach & Greens
    'https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&w=600&q=80', // Cauliflower
    'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=600&q=80', // Bell Peppers
    'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80', // Ginger Garlic
    'https://images.unsplash.com/photo-1504544750208-dc0358e63f7f?auto=format&fit=crop&w=600&q=80', // Fresh Mushrooms
    'https://images.unsplash.com/photo-1570586437263-ab629fccc818?auto=format&fit=crop&w=600&q=80', // Pumpkin
    'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80', // Sweet Corn
  ],
  dairy: [
    'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80', // Pure Milk
    'https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=600&q=80', // Fresh Paneer
    'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=600&q=80', // Cheddar & Cheese
    'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=600&q=80', // Golden Butter
    'https://images.unsplash.com/photo-1571212515416-fef01fc43637?auto=format&fit=crop&w=600&q=80', // Probiotic Yogurt
    'https://images.unsplash.com/photo-1528751014936-863e6e7a319c?auto=format&fit=crop&w=600&q=80', // Condensed & Cream
    'https://images.unsplash.com/photo-1527153857715-3908f2ae5e81?auto=format&fit=crop&w=600&q=80', // Farm Milk Bottle
    'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=600&q=80', // Dairy Spread
    'https://images.unsplash.com/photo-1452195100486-9cc805987862?auto=format&fit=crop&w=600&q=80', // Artisan Cheese
    'https://images.unsplash.com/photo-1559561853-08451507cbe7?auto=format&fit=crop&w=600&q=80', // Fresh Curd Cup
  ],
  snacks: [
    'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=600&q=80', // Crispy Chips
    'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80', // Cookies & Biscuits
    'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=600&q=80', // Traditional Namkeen
    'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=600&q=80', // Fine Chocolate
    'https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=600&q=80', // Instant Noodles
    'https://images.unsplash.com/photo-1578849278619-e73505e9610f?auto=format&fit=crop&w=600&q=80', // Popcorn
    'https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&w=600&q=80', // Salted Pretzels
    'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80', // Pastry Sweets
    'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=600&q=80', // Roasted Almonds
    'https://images.unsplash.com/photo-1505253758473-96b3015f240a?auto=format&fit=crop&w=600&q=80', // Energy Bites
  ],
  beverages: [
    'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80', // Premium Tea Leaves
    'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80', // Dark Roast Coffee
    'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=600&q=80', // Fresh Fruit Juice
    'https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=600&q=80', // Spring Water Bottle
    'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80', // Sparkling Cooler
    'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80', // Cold Brew Bottle
    'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80', // Green Tea Infusion
    'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=600&q=80', // Citrus Lemonade
    'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80', // Coconut Water
    'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80', // Herbal Beverage
  ],
  household: [
    'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=600&q=80', // Liquid Detergent
    'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=600&q=80', // Dishwashing & Cleaning
    'https://images.unsplash.com/photo-1584556812952-905ffd0c611a?auto=format&fit=crop&w=600&q=80', // Paper Towels & Tissues
    'https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=600&q=80', // Surface Disinfectant
    'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=600&q=80', // Natural Cleaning Spray
    'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&w=600&q=80', // Handwash Gel
    'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80', // Antiseptic Liquid
    'https://images.unsplash.com/photo-1585670210693-e7fdd16b142e?auto=format&fit=crop&w=600&q=80', // Fragrance & Air Freshener
    'https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=600&q=80', // Laundry Care
    'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=600&q=80', // Home Hygiene Kit
  ]
};

// 50 product templates per category (50 * 20 brands = 1000 per category * 7 = 7000 total)
interface ProductTemplate {
  namePattern: string;
  unit: string;
  basePrice: number;
  discountRange: [number, number];
  specType: string;
  specValue: string;
}

const CATEGORY_TEMPLATES: Record<CategoryId, ProductTemplate[]> = {
  grocery: [
    { namePattern: "Premium Basmati Rice", unit: "5 kg", basePrice: 580, discountRange: [10, 25], specType: "Grain Type", specValue: "Aged Himalayan Long Grain" },
    { namePattern: "Chakki Fresh Sharbati Atta", unit: "10 kg", basePrice: 460, discountRange: [8, 20], specType: "Wheat Type", specValue: "100% MP Sharbati Whole Wheat" },
    { namePattern: "Cold Pressed Kachi Ghani Mustard Oil", unit: "1 L", basePrice: 195, discountRange: [12, 28], specType: "Extraction", specValue: "Traditional Cold Pressed" },
    { namePattern: "Unpolished Toor Dal Arhar", unit: "1 kg", basePrice: 175, discountRange: [10, 22], specType: "Purity", specValue: "No Artifical Polish or Color" },
    { namePattern: "Pure Desi Cow Ghee (Bilona Churned)", unit: "500 ml", basePrice: 420, discountRange: [5, 18], specType: "Method", specValue: "Traditional Curd Churned Bilona" },
    { namePattern: "Organic Moong Dal Dhuli", unit: "1 kg", basePrice: 160, discountRange: [10, 20], specType: "Certification", specValue: "Certified Organic" },
    { namePattern: "Refined Sunflower Cooking Oil", unit: "1 L", basePrice: 145, discountRange: [8, 20], specType: "Fortification", specValue: "Vitamins A & D Fortified" },
    { namePattern: "Kashmiri Lal Mirch Powder (Vibrant Red)", unit: "200 g", basePrice: 110, discountRange: [10, 30], specType: "Pungency", specValue: "Mild Heat, High Color" },
    { namePattern: "Stone Ground Haldi Turmeric Powder", unit: "500 g", basePrice: 140, discountRange: [10, 25], specType: "Curcumin", specValue: "High 3.8% Curcumin Content" },
    { namePattern: "Royal Garam Masala Blend (16 Spices)", unit: "100 g", basePrice: 85, discountRange: [15, 30], specType: "Aroma", specValue: "Cryogenically Ground Whole Spices" },
    { namePattern: "Californian Natural Whole Almonds (Badam)", unit: "500 g", basePrice: 490, discountRange: [15, 30], specType: "Grade", specValue: "Premium Nonpareil Jumbo" },
    { namePattern: "Whole Cashew Nuts (Kaju W240)", unit: "500 g", basePrice: 540, discountRange: [12, 25], specType: "Grade", specValue: "White Whole W240" },
    { namePattern: "Kashmiri Walnut Kernels (Akhrot Giri)", unit: "250 g", basePrice: 380, discountRange: [10, 24], specType: "Origin", specValue: "Kashmir Valley Light Half Kernels" },
    { namePattern: "Arabian Royal Medjool Dates (Khajoor)", unit: "500 g", basePrice: 399, discountRange: [15, 35], specType: "Variety", specValue: "Natural Soft Caramel Dates" },
    { namePattern: "Pure Pink Himalayan Rock Salt Granules", unit: "1 kg", basePrice: 75, discountRange: [10, 25], specType: "Mineral Content", specValue: "84 Trace Minerals Unrefined" },
    { namePattern: "Organic Brown Sugar (Sulphur-Free)", unit: "1 kg", basePrice: 95, discountRange: [5, 15], specType: "Processing", specValue: "Chemical & Sulphur Free" },
    { namePattern: "Natural Jaggery Cubes (Gud)", unit: "900 g", basePrice: 80, discountRange: [8, 20], specType: "Ingredients", specValue: "100% Cane Juice, Zero Additives" },
    { namePattern: "Sona Masoori Raw Rice (1 Year Aged)", unit: "5 kg", basePrice: 340, discountRange: [8, 18], specType: "Aging", specValue: "12+ Months Naturally Aged" },
    { namePattern: "Black Mustard Seeds (Rai)", unit: "200 g", basePrice: 45, discountRange: [5, 15], specType: "Processing", specValue: "Machine Cleaned & Sorted" },
    { namePattern: "Jeera Cumin Seeds (Unadulterated)", unit: "200 g", basePrice: 125, discountRange: [10, 25], specType: "Essential Oils", specValue: "High Aroma Volatile Oils" },
    { namePattern: "Kabuli Chana Large Chickpeas", unit: "1 kg", basePrice: 190, discountRange: [10, 25], specType: "Grain Size", specValue: "11mm+ Jumbo White Chickpeas" },
    { namePattern: "Kala Chana Brown Desi Chickpeas", unit: "1 kg", basePrice: 130, discountRange: [10, 20], specType: "Nutritional Value", specValue: "High Iron & Dietary Fiber" },
    { namePattern: "Whole Wheat Sooji / Rawa", unit: "1 kg", basePrice: 65, discountRange: [5, 15], specType: "Texture", specValue: "Granular Even Roast Quality" },
    { namePattern: "Gram Flour Chana Besan (Pure)", unit: "1 kg", basePrice: 110, discountRange: [10, 20], specType: "Grind", specValue: "Fine Sifted 100% Bengal Gram" },
    { namePattern: "Roasted Salted Pistachios (Pista)", unit: "250 g", basePrice: 360, discountRange: [12, 28], specType: "Roast", specValue: "Dry Roasted In Shell" },
    { namePattern: "Golden Afghan Green Raisins (Kismis)", unit: "500 g", basePrice: 220, discountRange: [15, 30], specType: "Purity", specValue: "Naturally Sun-Dried Long Raisins" },
    { namePattern: "High-Fiber Rolled Wholegrain Oats", unit: "1 kg", basePrice: 180, discountRange: [10, 25], specType: "Dietary", specValue: "Beta-Glucan Rich Heart Friendly" },
    { namePattern: "Organic White Quinoa Grain", unit: "500 g", basePrice: 210, discountRange: [15, 30], specType: "Protein", specValue: "Complete Plant Amino Protein" },
    { namePattern: "Cold Pressed Virgin Coconut Oil", unit: "500 ml", basePrice: 260, discountRange: [10, 22], specType: "Extraction", specValue: "Wet Milled Raw Coconut Milk" },
    { namePattern: "Organic Chia Seeds (Superfood)", unit: "250 g", basePrice: 170, discountRange: [15, 35], specType: "Omega 3", specValue: "High Omega-3 Fatty Acids" },
    { namePattern: "Raw Flax Seeds (Alsi)", unit: "250 g", basePrice: 85, discountRange: [10, 25], specType: "Fiber", specValue: "Rich In Soluble Plant Lignans" },
    { namePattern: "Natural Ajwain Carom Seeds", unit: "100 g", basePrice: 50, discountRange: [8, 20], specType: "Aroma", specValue: "Crisp Fragrant Thymol Seeds" },
    { namePattern: "Malabar Whole Black Peppercorns", unit: "100 g", basePrice: 115, discountRange: [10, 22], specType: "Grade", specValue: "Tellicherry Bold Special Garbled" },
    { namePattern: "Green Cardamom Elaichi (8mm Bold)", unit: "50 g", basePrice: 190, discountRange: [10, 25], specType: "Pod Size", specValue: "Idukki 8mm+ Extra Green Bold" },
    { namePattern: "Aromatic Cinnamon Bark (Dalchini)", unit: "100 g", basePrice: 95, discountRange: [12, 28], specType: "Type", specValue: "True Ceylon Sweet Quill Bark" },
    { namePattern: "Whole Cloves (Laung)", unit: "50 g", basePrice: 90, discountRange: [10, 25], specType: "Quality", specValue: "Full Crown Head Spicy Cloves" },
    { namePattern: "Bay Leaves Tejpatta (Handpicked)", unit: "50 g", basePrice: 35, discountRange: [5, 20], specType: "Drying", specValue: "Shade Dried Aromatic Green Leaves" },
    { namePattern: "Fenugreek Seeds Methi Dana", unit: "200 g", basePrice: 48, discountRange: [8, 18], specType: "Purity", specValue: "100% Sorted Golden Amber Seeds" },
    { namePattern: "Fennel Seeds Saunf (Lucknowi Sweet)", unit: "200 g", basePrice: 85, discountRange: [10, 22], specType: "Variety", specValue: "Fragrant Small Green Lucknowi" },
    { namePattern: "Organic Foxtail Millet (Kangni)", unit: "1 kg", basePrice: 135, discountRange: [10, 25], specType: "Glycemic Index", specValue: "Low GI Diabetic Care Grain" },
    { namePattern: "Barnyard Millet (Sanwa Rice)", unit: "1 kg", basePrice: 145, discountRange: [10, 20], specType: "Fast Friendly", specValue: "Traditional Vrat Supergrain" },
    { namePattern: "Roasted Chana with Skin", unit: "500 g", basePrice: 95, discountRange: [10, 25], specType: "Snack Type", specValue: "Oil-Free Crunchy Protein Munch" },
    { namePattern: "Unrefined Sesame Gingelly Oil", unit: "1 L", basePrice: 280, discountRange: [8, 20], specType: "Flavor", specValue: "Traditional Chekku Wood Pressed" },
    { namePattern: "Pure Groundnut Peanuts (Singdana)", unit: "1 kg", basePrice: 165, discountRange: [10, 20], specType: "Moisture", specValue: "Double Cleaned Sun-Dried" },
    { namePattern: "Organic Brown Basmati Diet Rice", unit: "1 kg", basePrice: 160, discountRange: [12, 25], specType: "Dietary", specValue: "Whole Bran Layer Intact" },
    { namePattern: "Kasuri Methi Dry Fenugreek Leaves", unit: "50 g", basePrice: 45, discountRange: [10, 20], specType: "Origin", specValue: "Nagaur Rajasthan Fragrant Leaves" },
    { namePattern: "Amchur Dry Mango Powder", unit: "100 g", basePrice: 55, discountRange: [10, 20], specType: "Sourness", specValue: "100% Pure Green Raw Mango" },
    { namePattern: "White Sesame Seeds (Til)", unit: "200 g", basePrice: 80, discountRange: [10, 22], specType: "Purity", specValue: "Hulled Triple Washed Natural" },
    { namePattern: "Sunflower Seeds (Raw Kernels)", unit: "250 g", basePrice: 120, discountRange: [12, 30], specType: "Nutritional", specValue: "Rich In Vitamin E and Selenium" },
    { namePattern: "Pumpkin Seeds (Green Pepitas)", unit: "250 g", basePrice: 195, discountRange: [15, 32], specType: "Zinc Content", specValue: "High Plant Zinc & Magnesium" },
  ],
  fruits: [
    { namePattern: "Shimla Royal Delicious Red Apples", unit: "1 kg (4-5 pcs)", basePrice: 180, discountRange: [10, 25], specType: "Grade", specValue: "Grade A Hand-Sorted Mountain Grown" },
    { namePattern: "Fresh Robusta Golden Bananas", unit: "1 kg (6-8 pcs)", basePrice: 65, discountRange: [5, 18], specType: "Ripening", specValue: "Naturally Ethylene Chamber Ripened" },
    { namePattern: "Ratnagiri Alphonso Hapus Mangoes", unit: "1 Dozen (Box)", basePrice: 1150, discountRange: [12, 28], specType: "GI Certified", specValue: "100% Authentic Konkan Hapus" },
    { namePattern: "Nagpur Sweet Fresh Oranges", unit: "1 kg (5-6 pcs)", basePrice: 95, discountRange: [10, 24], specType: "Juiciness", specValue: "High Citrus Juice & Pulp Yield" },
    { namePattern: "Thompson Seedless Green Grapes", unit: "500 g", basePrice: 85, discountRange: [10, 25], specType: "Sweetness", specValue: "18+ Brix High Sugar Sweetness" },
    { namePattern: "Sharad Black Seedless Grapes", unit: "500 g", basePrice: 95, discountRange: [12, 25], specType: "Crispness", specValue: "Crunchy Thin-Skinned Berries" },
    { namePattern: "Bhagwa Ruby Red Pomegranate (Anaar)", unit: "1 kg (3-4 pcs)", basePrice: 220, discountRange: [10, 22], specType: "Arils", specValue: "Soft Seed Dark Crimson Arils" },
    { namePattern: "Fresh Red Lady Sweet Papaya", unit: "1 pc (approx 1.2 kg)", basePrice: 70, discountRange: [8, 20], specType: "Flavor", specValue: "Firm Sweet Salmon-Orange Flesh" },
    { namePattern: "Zespri SunGold Premium Kiwi", unit: "3 pcs Pack", basePrice: 175, discountRange: [15, 30], specType: "Vitamin C", specValue: "3x Vitamin C of Fresh Oranges" },
    { namePattern: "Crisp Imported Washington Red Apples", unit: "1 kg (4 pcs)", basePrice: 240, discountRange: [10, 20], specType: "Origin", specValue: "Pacific Northwest USA Orchard" },
    { namePattern: "Mahabaleshwar Fresh Strawberries", unit: "200 g Box", basePrice: 110, discountRange: [10, 30], specType: "Freshness", specValue: "Harvested Morning Same-Day Pack" },
    { namePattern: "Sugar Baby Striped Watermelon", unit: "1 pc (2.5-3 kg)", basePrice: 99, discountRange: [10, 25], specType: "Hydration", specValue: "92% Water Content Deep Red Core" },
    { namePattern: "Golden Honey Dew Muskmelon (Kharbooja)", unit: "1 pc (approx 1 kg)", basePrice: 75, discountRange: [10, 20], specType: "Aroma", specValue: "Sweet Floral Scent Creamy Flesh" },
    { namePattern: "Imported Fresh Blueberries", unit: "125 g Clamshell", basePrice: 260, discountRange: [15, 35], specType: "Antioxidants", specValue: "High Anthocyanin Superfruit" },
    { namePattern: "Yellaki Sweet Mini Bananas", unit: "500 g (6-8 pcs)", basePrice: 55, discountRange: [5, 15], specType: "Flavor", specValue: "Creamy Dense Aromatic Sweetness" },
    { namePattern: "Fresh Sweet Mosambi Sweet Lime", unit: "1 kg (5-6 pcs)", basePrice: 85, discountRange: [10, 22], specType: "Acidity", specValue: "Low Acid Mild Table Citrus" },
    { namePattern: "Thai Ruby Dragonfruit (Pitaya)", unit: "1 pc (approx 400 g)", basePrice: 135, discountRange: [12, 28], specType: "Variety", specValue: "Vibrant Fuchsia Flesh High Fiber" },
    { namePattern: "Queen Golden Sweet Pineapple", unit: "1 pc (approx 1 kg)", basePrice: 90, discountRange: [10, 25], specType: "Ripeness", specValue: "Crown Cut Golden Core Pineapple" },
    { namePattern: "Kinnow Mandarin Fresh Citrus", unit: "1 kg (5-6 pcs)", basePrice: 75, discountRange: [10, 20], specType: "Juicing", specValue: "Bursting Fresh Morning Squeeze" },
    { namePattern: "Green Bartlett Juicy Pears (Babugosha)", unit: "1 kg (4-5 pcs)", basePrice: 160, discountRange: [10, 25], specType: "Texture", specValue: "Melts In Mouth Smooth Butter Flesh" },
    { namePattern: "Himsagar Bengal Heirloom Mangoes", unit: "1 kg (3-4 pcs)", basePrice: 260, discountRange: [15, 30], specType: "Aroma", specValue: "Fiber-Free Luscious Pulp" },
    { namePattern: "Tender Coconut (Sweet Coastal Water)", unit: "1 pc (approx 300 ml water)", basePrice: 65, discountRange: [5, 15], specType: "Electrolytes", specValue: "Natural Potassium & Minerals" },
    { namePattern: "Fresh Guava Pink Thai (Amrood)", unit: "1 kg (3-4 pcs)", basePrice: 90, discountRange: [10, 25], specType: "Vitamin C", specValue: "Crisp Pink Center Vitamin Dense" },
    { namePattern: "Devgad Alphonso A-Grade Mangoes", unit: "1 Dozen Box", basePrice: 1250, discountRange: [10, 25], specType: "Quality", specValue: "Coastal Saline Soil Aroma" },
    { namePattern: "Seedless Watermelon Yellow Flesh", unit: "1 pc (2 kg)", basePrice: 130, discountRange: [12, 25], specType: "Exotic", specValue: "Honey Flavored Golden Meat" },
    { namePattern: "Fresh Indian Plum (Aloo Bukhara)", unit: "500 g", basePrice: 120, discountRange: [10, 25], specType: "Taste", specValue: "Sweet Tart Crimson Skin" },
    { namePattern: "Kinnaur High Altitude Royal Apples", unit: "1 kg (4 pcs)", basePrice: 210, discountRange: [10, 22], specType: "Elevation", specValue: "Grown at 8,000+ Feet" },
    { namePattern: "Imported Fresh Avocado (Hass Creamy)", unit: "2 pcs (approx 350 g)", basePrice: 199, discountRange: [15, 30], specType: "Fat Profile", specValue: "Healthy Monounsaturated Fats" },
    { namePattern: "Fresh Sweet Fig (Anjeer)", unit: "250 g Box", basePrice: 110, discountRange: [10, 25], specType: "Freshness", specValue: "Plump Tree-Ripened Honeyed Fig" },
    { namePattern: "Thai Rambutan Fresh Tropical Clusters", unit: "250 g Box", basePrice: 180, discountRange: [15, 30], specType: "Texture", specValue: "Translucent Juicy Grape-Like Bulb" },
    { namePattern: "Fresh Imported Mangosteen", unit: "250 g Box", basePrice: 220, discountRange: [15, 35], specType: "Title", specValue: "Queen of Tropical Exotics" },
    { namePattern: "Valencia Seedless Table Oranges", unit: "1 kg (4-5 pcs)", basePrice: 190, discountRange: [10, 20], specType: "Origin", specValue: "Imported Sweet Low Seed Citrus" },
    { namePattern: "Fresh Green Amrut Bananas", unit: "1 kg (6-7 pcs)", basePrice: 70, discountRange: [5, 18], specType: "Texture", specValue: "Firm Starchy Dessert Banana" },
    { namePattern: "Red Globe Imported Large Grapes", unit: "500 g", basePrice: 150, discountRange: [10, 25], specType: "Berry Size", specValue: "Large Crisp Seeded Table Grapes" },
    { namePattern: "Fresh Blackberry Berries Clamshell", unit: "125 g", basePrice: 280, discountRange: [15, 35], specType: "Origin", specValue: "Cold Climate Premium Soft Berry" },
    { namePattern: "Raspberries Fresh Punnet", unit: "125 g", basePrice: 295, discountRange: [15, 35], specType: "Delicacy", specValue: "Fragile Hand-Picked Sweet Berries" },
    { namePattern: "Coorg Hill Blood Oranges", unit: "1 kg (5-6 pcs)", basePrice: 140, discountRange: [10, 25], specType: "Anthocyanin", specValue: "Deep Maroon Slices Tart Sweet" },
    { namePattern: "Fresh Raw Green Mango (Kacha Aam)", unit: "500 g", basePrice: 50, discountRange: [5, 15], specType: "Use", specValue: "Tangy Pickling & Refreshing Chutney" },
    { namePattern: "Fresh Custard Apple (Sitaphal)", unit: "500 g (2-3 pcs)", basePrice: 110, discountRange: [10, 25], specType: "Pulp", specValue: "Creamy Granular Sugar Fruit" },
    { namePattern: "Fresh Sweet Sapota / Chikoo", unit: "500 g (5-6 pcs)", basePrice: 50, discountRange: [10, 20], specType: "Sugar", specValue: "Malty Brown Sugar Flesh" },
    { namePattern: "Crisp Green Granny Smith Apples", unit: "1 kg (4 pcs)", basePrice: 230, discountRange: [10, 22], specType: "Flavor", specValue: "Pleasantly Tart Baking Apple" },
    { namePattern: "Fresh Indian Gooseberry (Amla)", unit: "250 g", basePrice: 40, discountRange: [5, 15], specType: "Immunity", specValue: "Concentrated Raw Vitamin C" },
    { namePattern: "Fresh Imported Sweet Apricots", unit: "250 g Box", basePrice: 190, discountRange: [12, 28], specType: "Skin", specValue: "Velvety Peach Orange Flesh" },
    { namePattern: "Red Banana Kamalapur Variety", unit: "500 g (3-4 pcs)", basePrice: 85, discountRange: [10, 20], specType: "Potassium", specValue: "Berry Note Creamy Dense Pulp" },
    { namePattern: "Fresh Cherry Tomatoes Hybrid Fruit", unit: "250 g Punnet", basePrice: 60, discountRange: [10, 25], specType: "Sugar", specValue: "High Lycopene Popping Fruit" },
    { namePattern: "Sweet Starfruit Carambola", unit: "3 pcs Pack", basePrice: 80, discountRange: [10, 25], specType: "Shape", specValue: "Cross Section 5-Point Crisp Star" },
    { namePattern: "Fresh Passion Fruit Purple", unit: "4 pcs Pack", basePrice: 120, discountRange: [15, 30], specType: "Aromatic", specValue: "Tropical Tart Floral Gel Seed" },
    { namePattern: "Sun-Ripe Sweet Peach (Aadu)", unit: "500 g", basePrice: 160, discountRange: [12, 25], specType: "Harvest", specValue: "Himalayan Hill Valley Peach" },
    { namePattern: "Fresh Sweet Jujube (Indian Ber)", unit: "500 g", basePrice: 60, discountRange: [10, 20], specType: "Texture", specValue: "Crunchy Sweet Green Apple Mini" },
    { namePattern: "Orchard Immunity Fruit Basket Combo", unit: "3.5 kg Box", basePrice: 580, discountRange: [15, 30], specType: "Assortment", specValue: "Apples, Oranges, Bananas & Kiwi" },
  ],
  vegetables: [
    { namePattern: "Fresh Mountain Kufri Jyoti Potatoes", unit: "2 kg Bag", basePrice: 70, discountRange: [8, 20], specType: "Origin", specValue: "Low Sugar Thin-Skinned Mountain Harvest" },
    { namePattern: "Nashik Sun-Cured Pink Onions", unit: "2 kg Bag", basePrice: 85, discountRange: [10, 25], specType: "Pungency", specValue: "Rich Sulfur Long Storage Quality" },
    { namePattern: "Vine-Ripened Desi Country Tomatoes", unit: "1 kg", basePrice: 45, discountRange: [10, 30], specType: "Freshness", specValue: "Plump Firm Tangy Vine Tomatoes" },
    { namePattern: "Hydroponic Baby Palak Spinach", unit: "250 g Bunch", basePrice: 35, discountRange: [5, 20], specType: "Farming", specValue: "Zero Soil Washed Tender Leaves" },
    { namePattern: "Compact Snowball White Cauliflower", unit: "1 pc (approx 700 g)", basePrice: 50, discountRange: [10, 25], specType: "Color", specValue: "Pristine White Tight Florets" },
    { namePattern: "Crisp Green Cabbage", unit: "1 pc (approx 600 g)", basePrice: 38, discountRange: [8, 20], specType: "Texture", specValue: "Tightly Packed Crunchy Leaves" },
    { namePattern: "Ooty Red Sweet Winter Carrots", unit: "1 kg", basePrice: 65, discountRange: [10, 25], specType: "Beta Carotene", specValue: "High Vitamin A Sweet Core" },
    { namePattern: "Crisp Green Bell Pepper Capsicum", unit: "500 g", basePrice: 55, discountRange: [10, 25], specType: "Thickness", specValue: "Thick Walled Glossy Flesh" },
    { namePattern: "Tender Green Lady Finger (Bhindi)", unit: "500 g", basePrice: 45, discountRange: [10, 25], specType: "Texture", specValue: "Small Tender Seed Crisp Snap" },
    { namePattern: "Fresh French Beans Tender Cut", unit: "500 g", basePrice: 60, discountRange: [10, 22], specType: "Fiber", specValue: "Stringless Plump Emerald Pods" },
    { namePattern: "Sweet Garden Green Peas (Matar)", unit: "1 kg Pods", basePrice: 95, discountRange: [12, 30], specType: "Pod Quality", specValue: "Filled 9-10 Sweet Seed Pods" },
    { namePattern: "Fresh Bottle Gourd (Lauki / Dudhi)", unit: "1 pc (approx 800 g)", basePrice: 40, discountRange: [10, 20], specType: "Hydration", specValue: "Tender Soft Seed Digestible Veggie" },
    { namePattern: "Crisp Ridge Gourd (Turai)", unit: "500 g", basePrice: 45, discountRange: [10, 20], specType: "Tenderness", specValue: "Straight Green Slender Gourd" },
    { namePattern: "Small Bitter Gourd (Karela)", unit: "500 g", basePrice: 42, discountRange: [8, 20], specType: "Health Value", specValue: "Prickly Green Charantin Rich" },
    { namePattern: "White Button Mushrooms Fresh Tray", unit: "200 g Tray", basePrice: 60, discountRange: [10, 25], specType: "Spore Condition", specValue: "Closed Cup Firm Button Texture" },
    { namePattern: "Fresh Hydroponic English Cucumber", unit: "500 g (2 pcs)", basePrice: 48, discountRange: [10, 22], specType: "Skin", specValue: "Seedless Thin Skin Bitter-Free" },
    { namePattern: "Dark Crimson Beetroot (Chukandar)", unit: "500 g", basePrice: 38, discountRange: [10, 20], specType: "Iron", specValue: "Natural Betalain Rich Blood Builder" },
    { namePattern: "Crisp White Mooli Radish with Greens", unit: "1 kg Bunch", basePrice: 42, discountRange: [8, 18], specType: "Spice", specValue: "Mild Pungent Tender Watery Root" },
    { namePattern: "Plump Purple Round Brinjal (Baingan)", unit: "500 g", basePrice: 40, discountRange: [10, 22], specType: "Culinary", specValue: "Ideal For Smoky Bharta Roast" },
    { namePattern: "Fresh Green Coriander Dhania Bunch", unit: "100 g Bunch", basePrice: 20, discountRange: [5, 15], specType: "Aroma", specValue: "Washed Roots Fragrant Citrus Herb" },
    { namePattern: "Fresh Curry Leaves (Kadi Patta)", unit: "50 g Pack", basePrice: 15, discountRange: [5, 15], specType: "Freshness", specValue: "Intense Volatile Oil Coastal Leaf" },
    { namePattern: "Spicy Hari Mirch Green Chillies", unit: "200 g", basePrice: 25, discountRange: [5, 20], specType: "Scoville", specValue: "Crisp Sharp Heat Green Chillies" },
    { namePattern: "Old Mountain Ginger (Adrak)", unit: "250 g", basePrice: 45, discountRange: [10, 25], specType: "Fiber", specValue: "Matured Ginger High Gingerol" },
    { namePattern: "Jumbo Single Clove Garlic (Lahsun)", unit: "250 g", basePrice: 70, discountRange: [10, 22], specType: "Purity", specValue: "Paper White Dry Bulbs" },
    { namePattern: "Tender Moringa Drumsticks", unit: "250 g (3 pcs)", basePrice: 35, discountRange: [5, 18], specType: "Flesh", specValue: "Fleshy Pulp Rich Sambar Veggie" },
    { namePattern: "Fresh Yellow Zucchini", unit: "500 g", basePrice: 75, discountRange: [10, 25], specType: "Grade", specValue: "Exotic European Squash" },
    { namePattern: "Fresh Green Broccoli Florets", unit: "1 pc (approx 400 g)", basePrice: 85, discountRange: [12, 28], specType: "Nutrients", specValue: "High Sulforaphane Dense Crowns" },
    { namePattern: "Red & Yellow Bell Peppers Duo", unit: "2 pcs (approx 350 g)", basePrice: 110, discountRange: [15, 30], specType: "Sweetness", specValue: "Sweet Crunchy Greenhouse Crop" },
    { namePattern: "Hydroponic Iceberg Lettuce Head", unit: "1 pc (approx 350 g)", basePrice: 65, discountRange: [10, 25], specType: "Crunch", specValue: "Crisp Water Leaves Salad Base" },
    { namePattern: "Fresh Fenugreek Leaves (Methi)", unit: "250 g Bunch", basePrice: 30, discountRange: [5, 15], specType: "Herbal", specValue: "Tender Green Leaves Low Bitterness" },
    { namePattern: "Elephant Foot Yam (Suran / Jimikand)", unit: "500 g Cut", basePrice: 48, discountRange: [8, 20], specType: "Starch", specValue: "Dry Dense Starch Non-Itchy" },
    { namePattern: "Colocasia Root (Arbi / Taro)", unit: "500 g", basePrice: 45, discountRange: [10, 20], specType: "Selection", specValue: "Firm Oval Mud-Free Clean Roots" },
    { namePattern: "Raw Cooking Banana (Kacha Kela)", unit: "3 pcs Pack", basePrice: 35, discountRange: [5, 15], specType: "Use", specValue: "High Resistant Starch Curry Veggie" },
    { namePattern: "Fresh Sweet Pumpkin Kaddu Slice", unit: "500 g Cut", basePrice: 30, discountRange: [5, 15], specType: "Flesh", specValue: "Sweet Golden Dense Pulp" },
    { namePattern: "Ash Gourd Safed Petha", unit: "1 kg Cut", basePrice: 45, discountRange: [8, 20], specType: "Alkaline", specValue: "Highly Alkaline Detoxifying Juice" },
    { namePattern: "Cluster Beans Gawar Phali", unit: "250 g", basePrice: 32, discountRange: [5, 18], specType: "Tender", specValue: "Crisp Pods Rich In Soluble Guar" },
    { namePattern: "Snake Gourd Chichinda", unit: "500 g", basePrice: 38, discountRange: [8, 20], specType: "Cooling", specValue: "Striped Tender Water Gourd" },
    { namePattern: "Tindora Ivy Gourd Dondakaya", unit: "500 g", basePrice: 44, discountRange: [10, 22], specType: "Crunch", specValue: "Small Crunchy Stir-Fry Gourd" },
    { namePattern: "Fresh Sweet American Corn Cobs", unit: "2 pcs Tray", basePrice: 50, discountRange: [10, 25], specType: "Kernels", specValue: "Milky Tender Yellow Sweet Corn" },
    { namePattern: "Baby Corn Peeled Tray", unit: "200 g Tray", basePrice: 65, discountRange: [10, 22], specType: "Cut", specValue: "Tender Miniature Sweet Ears" },
    { namePattern: "Fresh Hydroponic Rocket Arugula", unit: "100 g Punnet", basePrice: 70, discountRange: [10, 25], specType: "Peppery", specValue: "Sharp Nutty Gourmet Salad Green" },
    { namePattern: "Italian Genovese Sweet Basil", unit: "50 g Bunch", basePrice: 40, discountRange: [5, 20], specType: "Aromatics", specValue: "Sweet Clove Fragrant Pesto Herb" },
    { namePattern: "Organic Alfalfa Sprouts Box", unit: "100 g Box", basePrice: 55, discountRange: [10, 20], specType: "Live Sprouts", specValue: "Hygienically Sprouted Greens" },
    { namePattern: "Mixed Green Moong Sprouts", unit: "200 g Box", basePrice: 45, discountRange: [5, 15], specType: "Bioavailability", specValue: "Germinated Live Plant Protein" },
    { namePattern: "Fresh Red Cabbage", unit: "1 pc (approx 500 g)", basePrice: 60, discountRange: [10, 25], specType: "Antioxidants", specValue: "Vibrant Violet Raw Salad Slaw" },
    { namePattern: "Fresh Celery Stalks with Leaves", unit: "250 g Bunch", basePrice: 65, discountRange: [10, 22], specType: "Juicing", specValue: "Crunchy Low Calorie Mineral Stems" },
    { namePattern: "Portobello Giant Brown Mushrooms", unit: "2 pcs Pack", basePrice: 120, discountRange: [12, 28], specType: "Texture", specValue: "Meaty Umami Rich Grilling Caps" },
    { namePattern: "Shallots Small Sambhar Onions", unit: "500 g", basePrice: 55, discountRange: [10, 20], specType: "Sweetness", specValue: "Concentrated Allium Gourmet Base" },
    { namePattern: "Fresh Lemon Nimbu (Seedless)", unit: "250 g (5-6 pcs)", basePrice: 35, discountRange: [5, 15], specType: "Citric Acid", specValue: "Thin-Peel Extra Juicy Green Limes" },
    { namePattern: "Chef's Daily Fresh Veggie Basket Combo", unit: "4.5 kg Box", basePrice: 320, discountRange: [15, 30], specType: "Assortment", specValue: "Potatoes, Onions, Tomatoes & Greens" },
  ],
  dairy: [
    { namePattern: "Fresh Pasteurized Full Cream Milk", unit: "1 L Pouch", basePrice: 68, discountRange: [4, 12], specType: "Fat Content", specValue: "6.0% Milk Fat Minimum" },
    { namePattern: "Standard Toned Fresh Milk", unit: "1 L Pouch", basePrice: 56, discountRange: [3, 10], specType: "Fat Content", specValue: "3.0% Milk Fat / 8.5% SNF" },
    { namePattern: "Traditional Malai Fresh Paneer", unit: "200 g Block", basePrice: 95, discountRange: [5, 18], specType: "Softness", specValue: "High Moisture Soft Cream Paneer" },
    { namePattern: "Salted Table Butter (Golden)", unit: "500 g Block", basePrice: 285, discountRange: [6, 15], specType: "Churning", specValue: "80% Pure Butterfat With Sea Salt" },
    { namePattern: "Pure A2 Desi Cow Ghee (Danedar)", unit: "500 ml Jar", basePrice: 480, discountRange: [8, 20], specType: "Aroma", specValue: "Golden Granular Slow Simmered" },
    { namePattern: "Thick Set Farmhouse Dahi Curd", unit: "400 g Tub", basePrice: 50, discountRange: [5, 15], specType: "Cultures", specValue: "Active Live Lactic Probiotic Cultures" },
    { namePattern: "Low-Fat High Protein Paneer", unit: "200 g Block", basePrice: 105, discountRange: [5, 15], specType: "Protein", specValue: "25g Protein Per 100g serving" },
    { namePattern: "Classic Processed Cheese Slices", unit: "200 g (10 Slices)", basePrice: 155, discountRange: [8, 20], specType: "Melt", specValue: "Perfect Quick Melts For Sandwiches" },
    { namePattern: "Mozzarella Pizza Grated Cheese", unit: "200 g Pouch", basePrice: 165, discountRange: [10, 22], specType: "Stretch", specValue: "High Elasticity Golden Bake Stretch" },
    { namePattern: "Greek Yogurt Alphonso Mango Flavor", unit: "100 g Cup", basePrice: 60, discountRange: [10, 25], specType: "Protein", specValue: "2x Protein of Ordinary Curd" },
    { namePattern: "Greek Yogurt Wild Strawberry Flavor", unit: "100 g Cup", basePrice: 60, discountRange: [10, 25], specType: "Fruit Content", specValue: "Real Fruit Puree & Probiotics" },
    { namePattern: "Natural Unsalted Cooking Butter", unit: "500 g Block", basePrice: 290, discountRange: [5, 15], specType: "Purity", specValue: "Zero Salt Pure Pastry Butter" },
    { namePattern: "Probiotic Buttermilk Masala Chaach", unit: "500 ml Tetra", basePrice: 30, discountRange: [5, 15], specType: "Seasoning", specValue: "Roasted Cumin, Ginger & Mint" },
    { namePattern: "Fresh Dairy Thick Cream (25% Fat)", unit: "250 ml Tetra", basePrice: 75, discountRange: [5, 15], specType: "Whipping", specValue: "Smooth Consistency Gravies & Soups" },
    { namePattern: "Mithai Sweet Condensed Milk", unit: "400 g Tin", basePrice: 145, discountRange: [6, 18], specType: "Sweetness", specValue: "Rich Caramel Texture Dessert Base" },
    { namePattern: "Artisan Sharp Aged Cheddar Block", unit: "150 g Pack", basePrice: 230, discountRange: [10, 25], specType: "Aging", specValue: "6-Month Naturally Cave Aged" },
    { namePattern: "Cream Cheese Plain Gourmet Spread", unit: "180 g Tub", basePrice: 195, discountRange: [10, 22], specType: "Texture", specValue: "Silky Smooth Bagel & Cheesecake Base" },
    { namePattern: "Fermented Probiotic Milk Shot (5-Pack)", unit: "5 x 65 ml", basePrice: 90, discountRange: [5, 15], specType: "CFU Count", specValue: "6.5 Billion Active Shirota Bacteria" },
    { namePattern: "Buffalo Milk High-Fat Mawa / Khoya", unit: "250 g Block", basePrice: 135, discountRange: [5, 18], specType: "Texture", specValue: "Slow Reduced Pure Milk Solids" },
    { namePattern: "Organic Antibiotic-Free Cow Milk", unit: "1 L Glass Bottle", basePrice: 92, discountRange: [6, 15], specType: "Farming", specValue: "Free Grazing Certified Grass-Fed" },
    { namePattern: "Rich Gouda Cheese Wedges", unit: "150 g Pack", basePrice: 210, discountRange: [10, 22], specType: "Origin", specValue: "Creamy Dutch Style Natural Cheese" },
    { namePattern: "Parmesan Style Hard Grating Cheese", unit: "100 g Block", basePrice: 280, discountRange: [10, 25], specType: "Aging", specValue: "12 Month Aged Umami Crystals" },
    { namePattern: "Flavored Kesar Pista Milk", unit: "200 ml Can", basePrice: 45, discountRange: [5, 15], specType: "Ingredients", specValue: "Real Saffron Strands & Pistachios" },
    { namePattern: "Chilled Chocolate Milk Shake", unit: "200 ml Tetra", basePrice: 40, discountRange: [5, 15], specType: "Cocoa", specValue: "Rich Dutch Cocoa Fortified Drink" },
    { namePattern: "Natural Soy Tofu Organic Firm", unit: "200 g Vacuum", basePrice: 85, discountRange: [10, 20], specType: "Vegan Dairy", specValue: "Non-GMO Soybean Curd Block" },
    { namePattern: "Creamy Garlic & Herb Cheese Spread", unit: "150 g Tub", basePrice: 125, discountRange: [8, 20], specType: "Flavor", specValue: "Infused With Roasted Garlic & Thyme" },
    { namePattern: "Spicy Jalapeno Mexican Cheese Dip", unit: "180 g Jar", basePrice: 140, discountRange: [10, 22], specType: "Heat", specValue: "Tangy Cheddar With Pickled Jalapeno" },
    { namePattern: "UHT Treated Long Shelf Life Milk", unit: "1 L Tetra", basePrice: 78, discountRange: [5, 15], specType: "Shelf Life", specValue: "No Boiling Needed 180-Day Safe" },
    { namePattern: "Natural Ricotta Light Whey Cheese", unit: "200 g Tub", basePrice: 160, discountRange: [10, 22], specType: "Fat", specValue: "Low Fat Delicate Italian Cheese" },
    { namePattern: "Bocconcini Fresh Mozzarella Balls", unit: "150 g Tub", basePrice: 220, discountRange: [10, 25], specType: "Brine", specValue: "Stored In Natural Whey Brine" },
    { namePattern: "Pure Buffalo Ghee Traditional White", unit: "1 L Jar", basePrice: 720, discountRange: [8, 20], specType: "Aroma", specValue: "High Smoke Point Traditional Ghee" },
    { namePattern: "Kolkata Sweet Misti Doi Earthen Pot", unit: "200 g Matka", basePrice: 65, discountRange: [5, 18], specType: "Clay Matka", specValue: "Caramelized Cultured Sweet Yogurt" },
    { namePattern: "Probiotic Mango Lassi Chilled Bottle", unit: "250 ml Bottle", basePrice: 45, discountRange: [5, 15], specType: "Refreshment", specValue: "Smooth Yogurt With Ratnagiri Pulp" },
    { namePattern: "Whipping Heavy Dairy Cream (35% Fat)", unit: "500 ml Pack", basePrice: 220, discountRange: [8, 20], specType: "Stiff Peaks", specValue: "Professional Bakery Grade Whipping" },
    { namePattern: "Mascarpone Cream Cheese For Tiramisu", unit: "250 g Tub", basePrice: 260, discountRange: [10, 22], specType: "Italian", specValue: "Velvety Rich Confectionery Cream" },
    { namePattern: "Feta Cheese In Herb Olive Brine", unit: "150 g Jar", basePrice: 275, discountRange: [10, 25], specType: "Salad Cheese", specValue: "Crumbly Tangy Mediterranean Cube" },
    { namePattern: "Skimmed Milk Powder Instant Dissolve", unit: "500 g Pouch", basePrice: 210, discountRange: [6, 18], specType: "Solubility", specValue: "99% Fat Free High Calcium Powder" },
    { namePattern: "Dairy Whitener For Tea & Coffee", unit: "1 kg Pouch", basePrice: 380, discountRange: [8, 20], specType: "Convenience", specValue: "Creates Creamy Golden Cup" },
    { namePattern: "Natural Sour Cream Cultured", unit: "200 g Tub", basePrice: 130, discountRange: [8, 20], specType: "Acidity", specValue: "Tangy Dressing For Nachos & Tacos" },
    { namePattern: "Almond Milk Plant Dairy Alternative", unit: "1 L Tetra", basePrice: 240, discountRange: [10, 25], specType: "Dairy Free", specValue: "Lactose Free Unsweetened Almond" },
    { namePattern: "Oat Milk Barista Edition", unit: "1 L Tetra", basePrice: 260, discountRange: [10, 22], specType: "Foaming", specValue: "Creamy Microfoam For Coffee Latte" },
    { namePattern: "Coconut Milk High-Fat Culinary", unit: "400 ml Can", basePrice: 125, discountRange: [8, 20], specType: "Curries", specValue: "First Pressing Thick Coconut Milk" },
    { namePattern: "Desi Cow Milk Paneer Tikka Cubes", unit: "250 g Block", basePrice: 130, discountRange: [5, 18], specType: "Cut", specValue: "Evenly Diced Grilling Paneer" },
    { namePattern: "Processed Cheese Spread Plain", unit: "200 g Glass Jar", basePrice: 140, discountRange: [6, 18], specType: "Spreadability", specValue: "Room Temperature Smooth Spread" },
    { namePattern: "Smoked Gouda Semi Hard Cheese", unit: "150 g Pack", basePrice: 260, discountRange: [10, 25], specType: "Smoking", specValue: "Natural Beechwood Smoked Flavor" },
    { namePattern: "Fresh Sweet Rabdi Traditional Milk Sweet", unit: "200 g Cup", basePrice: 90, discountRange: [5, 15], specType: "Layers", specValue: "Slow Boiled Clotted Cream Scrapes" },
    { namePattern: "Dry Khoya Jamun Ready Mix", unit: "200 g Pouch", basePrice: 110, discountRange: [10, 22], specType: "Festive", specValue: "Instant Melt In Mouth Gulab Jamun" },
    { namePattern: "Brie Soft Ripened French Style Cheese", unit: "125 g Wheel", basePrice: 320, discountRange: [12, 28], specType: "Edible Rind", specValue: "Creamy Gooey Center White Mold Rind" },
    { namePattern: "Whey Protein Isolate Unflavored Dairy", unit: "500 g Tub", basePrice: 1450, discountRange: [15, 30], specType: "BCAA", specValue: "90% Pure Cross Flow Microfiltered" },
    { namePattern: "Artisan Breakfast Dairy Gift Hamper", unit: "1 Hamper Box", basePrice: 650, discountRange: [12, 25], specType: "Collection", specValue: "Artisan Cheese, Butter & Greek Yogurt" },
  ],
  snacks: [
    { namePattern: "Classic Salted Golden Potato Chips", unit: "115 g Pouch", basePrice: 50, discountRange: [10, 25], specType: "Crispness", specValue: "Thin Cut Sea Salt Cooked Crisps" },
    { namePattern: "Spanish Tomato Tango Potato Crisps", unit: "115 g Pouch", basePrice: 50, discountRange: [10, 25], specType: "Flavor", specValue: "Sun-Ripened Tomato & Herb Tang" },
    { namePattern: "India\'s Magic Masala Spiced Chips", unit: "115 g Pouch", basePrice: 50, discountRange: [10, 25], specType: "Spicing", specValue: "Authentic Zesty Indian Street Masala" },
    { namePattern: "Crunchy Bikaneri Aloo Bhujia Namkeen", unit: "400 g Pouch", basePrice: 115, discountRange: [10, 25], specType: "Moth Dal", specValue: "Crisp Tepary Bean Flour & Spices" },
    { namePattern: "Good Day Rich Butter Cashew Cookies", unit: "200 g Pack", basePrice: 45, discountRange: [5, 20], specType: "Baking", specValue: "Loaded With Butter & Cashew Bits" },
    { namePattern: "Royal Bourbon Dark Chocolate Cream Biscuits", unit: "150 g Pack", basePrice: 35, discountRange: [5, 18], specType: "Filling", specValue: "Rich Cocoa Cream Between Sugar Biscuits" },
    { namePattern: "Original Glucose Energy Biscuits", unit: "250 g Value Pack", basePrice: 30, discountRange: [5, 15], specType: "Heritage", specValue: "Wheat & Milk Enriched Tea Partner" },
    { namePattern: "Cadbury Dairy Milk Silk Chocolate Bar", unit: "150 g Bar", basePrice: 175, discountRange: [8, 20], specType: "Melt", specValue: "Ultra Smooth Creamy Milk Chocolate" },
    { namePattern: "Cadbury Bournville 70% Dark Cocoa", unit: "80 g Bar", basePrice: 110, discountRange: [10, 22], specType: "Cocoa Origin", specValue: "Slow Conched Intense Dark Bar" },
    { namePattern: "Traditional Roasted Moong Dal Namkeen", unit: "200 g Pouch", basePrice: 65, discountRange: [10, 22], specType: "Protein", specValue: "Lightly Salted Crispy Yellow Moong" },
    { namePattern: "Royal Navratan Mixture Special Namkeen", unit: "400 g Pouch", basePrice: 125, discountRange: [10, 25], specType: "Nuts Included", specValue: "Blend of 9 Savory Sev & Dry Fruits" },
    { namePattern: "Spicy Masala Munch Corn Curls", unit: "90 g Pouch", basePrice: 30, discountRange: [5, 18], specType: "Texture", specValue: "Zig-Zag Crispy Chatpata Puff" },
    { namePattern: "2-Minute Instant Masala Noodles 4-Pack", unit: "280 g Pack", basePrice: 60, discountRange: [5, 15], specType: "Tastemaker", specValue: "Favorite Blend of 10 Roasted Spices" },
    { namePattern: "Achaari Masti Corn Tortilla Triangles", unit: "130 g Pouch", basePrice: 50, discountRange: [10, 20], specType: "Crunch", specValue: "Tangy Mango Pickle Seasoned Corn" },
    { namePattern: "Dark Fantasy Molten Choco-Fills Cookies", unit: "300 g Big Box", basePrice: 140, discountRange: [10, 28], specType: "Center", specValue: "Warm Flowing Rich Chocolate Center" },
    { namePattern: "Cheese Supreme Nacho Tortilla Chips", unit: "150 g Bag", basePrice: 90, discountRange: [10, 25], specType: "Cheese", specValue: "Toasted Stone Ground Corn Chips" },
    { namePattern: "Original Stacked Potato Crisps Canister", unit: "107 g Can", basePrice: 120, discountRange: [10, 25], specType: "Packaging", specValue: "Cylindrical Shield Zero Breakage" },
    { namePattern: "Sour Cream & Onion Potato Crisps Canister", unit: "107 g Can", basePrice: 120, discountRange: [10, 25], specType: "Tang", specValue: "Zesty Spring Onion & Sour Cream" },
    { namePattern: "Instant Butter Popcorn Microwave Bag", unit: "3 x 85 g", basePrice: 110, discountRange: [10, 22], specType: "Movie Snack", specValue: "100% Whole Grain Golden Corn" },
    { namePattern: "Artisanal Chocochip Butter Cookies", unit: "150 g Box", basePrice: 85, discountRange: [10, 25], specType: "Chocochips", specValue: "Loaded With Belgian Cocoa Morsels" },
    { namePattern: "Whole Grain Multigrain Energy Bar", unit: "6 x 38 g", basePrice: 240, discountRange: [15, 30], specType: "No Added Sugar", specValue: "Dates, Oats, Almonds & Seeds" },
    { namePattern: "KitKat 4-Finger Milk Chocolate Wafer", unit: "3 x 38 g", basePrice: 90, discountRange: [8, 20], specType: "Break Snack", specValue: "Crisp Oven Wafers In Smooth Milk Coat" },
    { namePattern: "Masala Wafers Crunchy Potato Chips", unit: "150 g Pack", basePrice: 40, discountRange: [5, 18], specType: "Heritage", specValue: "Traditional Gujarati Thin Wafer" },
    { namePattern: "Spicy Bakarwadi Maharashtrian Crisps", unit: "250 g Box", basePrice: 95, discountRange: [8, 20], specType: "Flavor Spiral", specValue: "Poppy Seed Coconut Spiced Roll" },
    { namePattern: "Baked Multigrain Veggie Stix (Low Oil)", unit: "100 g Pouch", basePrice: 45, discountRange: [10, 25], specType: "Baking", specValue: "Air Popped 40% Less Saturated Fat" },
    { namePattern: "Roasted Salted Jumbo Cashews Snack Pouch", unit: "150 g Pack", basePrice: 210, discountRange: [12, 28], specType: "Dry Roast", specValue: "Himalayan Pink Salt Glazed W240" },
    { namePattern: "Spicy Masala Coated Peanuts (Tasty)", unit: "200 g Pack", basePrice: 55, discountRange: [10, 20], specType: "Gram Flour", specValue: "Crunchy Besan Shell Spiced Groundnut" },
    { namePattern: "Roasted Peri Peri Makhana Foxnuts", unit: "80 g Jar", basePrice: 130, discountRange: [15, 30], specType: "Superfood", specValue: "Low Calorie High Calcium Lotus Seeds" },
    { namePattern: "Himalayan Salted Caramel Gourmet Popcorn", unit: "125 g Tin", basePrice: 145, discountRange: [12, 28], specType: "Caramel", specValue: "Double Glazed Molasses & Sea Salt" },
    { namePattern: "Atta Whole Wheat Instant Veggie Noodles", unit: "4 x 72 g", basePrice: 85, discountRange: [8, 20], specType: "Healthier", specValue: "Grain Fiber Noodles With Dehydrated Veg" },
    { namePattern: "Salted Cocktail Crackers Biscuits", unit: "200 g Pack", basePrice: 40, discountRange: [5, 15], specType: "Lightness", specValue: "Crisp Airy Salted Snack Crackers" },
    { namePattern: "Sweet & Salty Krackjack Biscuits", unit: "200 g Pack", basePrice: 40, discountRange: [5, 15], specType: "Dual Taste", specValue: "Unique Sugar-Salt Balancing Crunch" },
    { namePattern: "Hide & Seek Fab Choco Cream Sandwich", unit: "120 g Pack", basePrice: 35, discountRange: [5, 18], specType: "Chocochips", specValue: "Dark Cookies With Chocolate Fill" },
    { namePattern: "Celebrations Rich Chocolate Gift Pack", unit: "186 g Box", basePrice: 199, discountRange: [10, 25], specType: "Gifting", specValue: "Assortment of Dairy Milk & 5 Star" },
    { namePattern: "Ferrero Rocher Hazelnut Pralines (8 Pcs)", unit: "100 g Box", basePrice: 399, discountRange: [10, 22], specType: "Luxury", specValue: "Whole Hazelnut In Crisp Wafer Shell" },
    { namePattern: "Traditional Soan Papdi Flaky Sweet", unit: "400 g Box", basePrice: 140, discountRange: [10, 25], specType: "Texture", specValue: "Crisp Fine Fibers Melt In Mouth Ghee" },
    { namePattern: "Kaju Katli Diamond Silver Cashew Fudge", unit: "250 g Box", basePrice: 320, discountRange: [10, 22], specType: "Festive", specValue: "Pure Goan Cashews Delicate Silver Leaf" },
    { namePattern: "Rasgulla Canned Spongy Cottage Cheese Sweet", unit: "1 kg Can", basePrice: 220, discountRange: [10, 25], specType: "Syrup", specValue: "Light Aromatic Rose Sugar Syrup" },
    { namePattern: "Gulab Jamun Rich Khoya Sweets Tin", unit: "1 kg Can", basePrice: 235, discountRange: [10, 25], specType: "Ghee Fried", specValue: "Cardamom & Saffron Infused Dumplings" },
    { namePattern: "Roasted Multigrain Sev Murmura Bhel Mix", unit: "250 g Pouch", basePrice: 50, discountRange: [8, 20], specType: "Low Calorie", specValue: "Puffed Rice, Crispy Flakes & Peanuts" },
    { namePattern: "Dry Mathri Spiced Flour Crisps", unit: "300 g Pouch", basePrice: 75, discountRange: [8, 20], specType: "Ajwain Note", specValue: "Traditional North Indian Flaky Mathri" },
    { namePattern: "Spicy Banana Chips Kerala Style", unit: "200 g Pack", basePrice: 85, discountRange: [10, 22], specType: "Coconut Oil", specValue: "Thin Nendran Bananas Crisped In Pure Oil" },
    { namePattern: "Oatmeal Digestive Fiber Biscuits", unit: "250 g Pack", basePrice: 70, discountRange: [8, 20], specType: "Digestion", specValue: "100% Wheat Bran & Coarse Oats" },
    { namePattern: "Nutty Peanut Chikki Jaggery Bar", unit: "300 g Pack", basePrice: 90, discountRange: [8, 20], specType: "Energy", specValue: "Golden Roasted Peanuts & Pure Jaggery" },
    { namePattern: "Sweet White Petha Agra Authentic", unit: "400 g Box", basePrice: 95, discountRange: [10, 22], specType: "Heritage", specValue: "Translucent Sweet Ash Gourd Candy" },
    { namePattern: "Chilli Garlic Potato Sticks Snack", unit: "150 g Pouch", basePrice: 45, discountRange: [10, 25], specType: "Seasoning", specValue: "Spicy Pungent Crunchy Shoestring Fries" },
    { namePattern: "Roasted Pumpkin & Sunflower Seeds Trail", unit: "150 g Jar", basePrice: 160, discountRange: [12, 28], specType: "Keto Snack", specValue: "Lightly Salted High Protein Seed Mix" },
    { namePattern: "Korean Style Spicy Ramyeon Noodles", unit: "120 g Bowl", basePrice: 110, discountRange: [10, 25], specType: "Heat Level", specValue: "Fiery Pepper Broth Chewy Thick Noodles" },
    { namePattern: "Cheese & Jalapeno Baked Pretzel Crisps", unit: "100 g Pouch", basePrice: 85, discountRange: [10, 25], specType: "Baking", specValue: "Flat Crunchy Pretzel Bites" },
    { namePattern: "Family Weekend Snack & Munch Hamper", unit: "1 Hamper Box", basePrice: 520, discountRange: [15, 30], specType: "Variety", specValue: "Chips, Cookies, Namkeens & Chocolates" },
  ],
  beverages: [
    { namePattern: "Assam Gold CTC Leaf Black Tea", unit: "500 g Pack", basePrice: 280, discountRange: [8, 20], specType: "Liquor Strength", specValue: "Rich Brisk Amber Cup With Strong Aroma" },
    { namePattern: "Brooke Bond Taj Mahal Orthodox Tea", unit: "250 g Pack", basePrice: 195, discountRange: [8, 18], specType: "Notes", specValue: "Precious Long Leaves Delicate Floral Note" },
    { namePattern: "100% Pure Instant Coffee Granules", unit: "200 g Glass Jar", basePrice: 420, discountRange: [10, 25], specType: "Blend", specValue: "Agglomerated Robusta & Arabica Roast" },
    { namePattern: "South Indian Filter Coffee Powder (80:20)", unit: "500 g Pack", basePrice: 260, discountRange: [10, 22], specType: "Chicory Ratio", specValue: "80% Arabica Plantation-A, 20% Chicory" },
    { namePattern: "Pure Pomegranate Fruit Nectar Juice", unit: "1 L Tetra", basePrice: 140, discountRange: [10, 25], specType: "Fruit Content", specValue: "Real Fruit Goodness No Added Colors" },
    { namePattern: "100% Pure Orange Juice with Pulp Slices", unit: "1 L Tetra", basePrice: 155, discountRange: [10, 25], specType: "Preservatives", specValue: "No Added Sugar, Not From Concentrate" },
    { namePattern: "Mixed Fruit Delight Morning Juice", unit: "1 L Tetra", basePrice: 130, discountRange: [10, 25], specType: "Blend", specValue: "Apples, Bananas, Guavas, Oranges & Mango" },
    { namePattern: "Coca-Cola Zero Sugar Refreshing Can", unit: "6 x 300 ml", basePrice: 240, discountRange: [8, 20], specType: "Calories", specValue: "Zero Sugar Great Classic Coca Taste" },
    { namePattern: "Thums Up Toofani Charged Carbonated Drink", unit: "750 ml Bottle", basePrice: 45, discountRange: [5, 15], specType: "Fizz", specValue: "Strong Spicy Fizzy Carbonation" },
    { namePattern: "Sprite Crisp Lemon-Lime Soda", unit: "750 ml Bottle", basePrice: 45, discountRange: [5, 15], specType: "Flavor", specValue: "Clear Natural Lemon Flavored Refresher" },
    { namePattern: "Energy Drink Vitalizes Body & Mind", unit: "250 ml Can", basePrice: 125, discountRange: [5, 18], specType: "Energy Matrix", specValue: "Caffeine, Taurine & B-Complex Vitamins" },
    { namePattern: "Packaged Natural Mineral Water (10-Stage)", unit: "1 L Bottle", basePrice: 20, discountRange: [0, 10], specType: "Purity", specValue: "Ozonized & UV Treated With Minerals" },
    { namePattern: "Extra Strong Club Carbonated Soda", unit: "750 ml Bottle", basePrice: 25, discountRange: [0, 10], specType: "Sparkle", specValue: "High Fizz Pressure Effervescence" },
    { namePattern: "Mango Drink Frooti Real Pulp", unit: "1.2 L Bottle", basePrice: 75, discountRange: [5, 18], specType: "Fruit", specValue: "Authentic Totapuri Sweet Mango Blend" },
    { namePattern: "Appy Fizz Sparkling Apple Juice Drink", unit: "600 ml Bottle", basePrice: 40, discountRange: [5, 15], specType: "Bubbles", specValue: "Crisp Apple Flavored Sparkling Cooler" },
    { namePattern: "Bournvita Inner Strength Nutrition Powder", unit: "1 kg Jar", basePrice: 440, discountRange: [8, 20], specType: "Immuno-Nutrients", specValue: "Vitamin A, B12, C, Iron & Zinc" },
    { namePattern: "Horlicks Classic Malt Health Drink", unit: "1 kg Jar", basePrice: 460, discountRange: [8, 20], specType: "Growth", specValue: "Clinically Proven 2x Bone Strength" },
    { namePattern: "Traditional Cooling Rose Sharbat RoohAfza", unit: "750 ml Glass", basePrice: 170, discountRange: [5, 18], specType: "Herbal Essence", specValue: "Distillate of Rose, Kewra, Mint & Berries" },
    { namePattern: "Pure Darjeeling First Flush Green Tea", unit: "100 g Tin", basePrice: 310, discountRange: [10, 25], specType: "Elevation", specValue: "Himalayan Gardens Unfermented Whole Leaf" },
    { namePattern: "English Breakfast Classic Black Tea Bags", unit: "25 Tea Bags", basePrice: 190, discountRange: [10, 25], specType: "Blend", specValue: "Robust Full-Bodied Morning Brew" },
    { namePattern: "Pure Chamomile Herbal Infusion Bags", unit: "20 Tea Bags", basePrice: 240, discountRange: [12, 28], specType: "Caffeine Free", specValue: "Whole Dried Chamomile Flowers For Rest" },
    { namePattern: "Cold Brew Steeped Coffee Canister", unit: "250 ml Can", basePrice: 99, discountRange: [10, 25], specType: "Brew Time", specValue: "18-Hour Slow Cold Water Steeped" },
    { namePattern: "Aam Panna Raw Mango Refreshing Drink", unit: "250 ml Pouch", basePrice: 35, discountRange: [5, 15], specType: "Heat Busters", specValue: "Roast Cumin, Mint & Raw Green Mango" },
    { namePattern: "Jaljeera Tangy Cumin Digestive Drink", unit: "250 ml Pouch", basePrice: 35, discountRange: [5, 15], specType: "Digestive", specValue: "Tangy Tamarind, Rock Salt & Black Pepper" },
    { namePattern: "Natural Himalayan Spring Water Glass Bottle", unit: "750 ml Glass", basePrice: 75, discountRange: [5, 15], specType: "Source", specValue: "Direct Natural Aquifer Bottling" },
    { namePattern: "French Vanilla Flavored Instant Coffee", unit: "100 g Jar", basePrice: 320, discountRange: [10, 25], specType: "Flavoring", specValue: "Infused With Natural Madagascar Vanilla" },
    { namePattern: "Earl Grey Bergamot Flavored Black Tea", unit: "25 Tea Bags", basePrice: 220, discountRange: [10, 25], specType: "Citrus Note", specValue: "Fine Ceylon Tea Scented With Bergamot" },
    { namePattern: "Tender Coconut Water Chilled Can", unit: "200 ml Tetra", basePrice: 50, discountRange: [5, 18], specType: "100% Water", specValue: "Bio-Clean Coconut Water No Added Flavor" },
    { namePattern: "Ginger Cardamom Spiced Tea Bags", unit: "25 Tea Bags", basePrice: 165, discountRange: [8, 20], specType: "Desi Chai", specValue: "Crushed Dried Ginger & Green Cardamom" },
    { namePattern: "Alphonso Aamras Pure Mango Pulp Sip", unit: "1 L Tetra", basePrice: 135, discountRange: [10, 22], specType: "Indulgence", specValue: "Sweet Thick Pure Fruit Nectar" },
    { namePattern: "Diet Cranberry Cocktail Juice", unit: "1 L Bottle", basePrice: 190, discountRange: [10, 25], specType: "Health", specValue: "Antioxidant Rich Urinary Health Support" },
    { namePattern: "Natural Aloe Vera Pulp Juice", unit: "1 L Bottle", basePrice: 180, discountRange: [12, 28], specType: "Detox", specValue: "99% Pure Inner Leaf Aloe Gel" },
    { namePattern: "Amla Juice Cold Pressed (Immunity Boost)", unit: "1 L Bottle", basePrice: 160, discountRange: [10, 25], specType: "Vitamin C", specValue: "Pure Indian Gooseberry Juice" },
    { namePattern: "Kashmiri Kahwa Green Tea with Spices", unit: "100 g Tin", basePrice: 290, discountRange: [10, 25], specType: "Ingredients", specValue: "Green Tea, Saffron, Almonds & Cinnamon" },
    { namePattern: "Instant Hazelnut Dark Roast Coffee", unit: "100 g Jar", basePrice: 340, discountRange: [10, 25], specType: "Nutty Note", specValue: "Toasted Hazelnut Infused Arabica" },
    { namePattern: "Dark Roast Espresso Coffee Beans", unit: "250 g Bag", basePrice: 360, discountRange: [10, 22], specType: "Roast Level", specValue: "Dark Italian Roast Whole Bean" },
    { namePattern: "Tonic Water Carbonated Mixer", unit: "6 x 250 ml", basePrice: 270, discountRange: [8, 20], specType: "Quinine", specValue: "Botanical Bitter Quinine Premium Mixer" },
    { namePattern: "Ginger Ale Fizzy Botanical Cooler", unit: "6 x 250 ml", basePrice: 270, discountRange: [8, 20], specType: "Spice Note", specValue: "Real Ginger Extract Effervescent Drink" },
    { namePattern: "Matcha Japanese Ceremonial Green Tea", unit: "50 g Tin", basePrice: 650, discountRange: [15, 30], specType: "Shade Grown", specValue: "Stone Ground Tencha High L-Theanine" },
    { namePattern: "Lemon Iced Tea Ready Mix Powder", unit: "500 g Tub", basePrice: 160, discountRange: [8, 20], specType: "Instant Mix", specValue: "Just Add Chilled Water & Ice" },
    { namePattern: "Peach Iced Tea Refreshment Powder", unit: "500 g Tub", basePrice: 160, discountRange: [8, 20], specType: "Fruit Essence", specValue: "Tangy Juicy Yellow Peach Infusion" },
    { namePattern: "Guava Chilli Nectar Sweet & Spicy Juice", unit: "1 L Tetra", basePrice: 135, discountRange: [10, 22], specType: "Desi Twist", specValue: "Pink Guava With Pinch of Rock Salt & Chilli" },
    { namePattern: "Apple Cider Vinegar With The Mother", unit: "500 ml Glass", basePrice: 390, discountRange: [15, 30], specType: "Fermentation", specValue: "Raw Unfiltered Enzymes & Potassium" },
    { namePattern: "Kombucha Fermented Organic Tea (Ginger Lemon)", unit: "330 ml Glass", basePrice: 160, discountRange: [10, 25], specType: "Live SCOBY", specValue: "Sparkling Fermented Probiotic Tea" },
    { namePattern: "Sparkling Mineral Water Perrier Style", unit: "330 ml Bottle", basePrice: 95, discountRange: [10, 20], specType: "Bubbles", specValue: "Naturally Carbonated Volcanic Spring" },
    { namePattern: "Protein Shake Cold Vanilla Flavor", unit: "330 ml Tetra", basePrice: 140, discountRange: [10, 22], specType: "Protein", specValue: "20g Whey Protein Zero Added Sugar" },
    { namePattern: "Badam Thandai Spiced Milk Mixer", unit: "750 ml Bottle", basePrice: 260, discountRange: [10, 25], specType: "Festive", specValue: "Almonds, Pistachios, Fennel & Saffron" },
    { namePattern: "Cold Pressed Orange Valencia Morning Juice", unit: "300 ml Bottle", basePrice: 90, discountRange: [10, 20], specType: "Raw", specValue: "High Pressure Processed (HPP) Raw Juice" },
    { namePattern: "Beetroot Carrot Apple Cold Pressed Blend", unit: "300 ml Bottle", basePrice: 95, discountRange: [10, 20], specType: "Vitality", specValue: "ABC Detox Juice No Added Water" },
    { namePattern: "Beverage Connoisseur Refreshment Box", unit: "1 Hamper Box", basePrice: 620, discountRange: [15, 30], specType: "Gourmet", specValue: "Artisan Coffee, Leaf Teas & Sparkling Coolers" },
  ],
  household: [
    { namePattern: "Matic Top Load Concentrated Liquid Detergent", unit: "2 L Bottle", basePrice: 390, discountRange: [10, 25], specType: "Stain Removal", specValue: "Deep Fiber Penetration Enzymatic Action" },
    { namePattern: "Matic Front Load High Efficiency Liquid Detergent", unit: "2 L Bottle", basePrice: 420, discountRange: [10, 25], specType: "Foam Control", specValue: "Low Suds Formula Protects Drum" },
    { namePattern: "Complete Active Stain Remover Powder", unit: "4 kg Bag", basePrice: 560, discountRange: [10, 22], specType: "Brightness", specValue: "Built-In Oxy-Stain Lifters & Brighteners" },
    { namePattern: "Lemon Power Degreasing Dishwash Gel", unit: "750 ml Bottle", basePrice: 165, discountRange: [10, 25], specType: "Grease Cut", specValue: "1 Spoon Cuts Tough Burnt Oil Grease" },
    { namePattern: "Anti-Odor Dishwash Scrub Bar (4-Pack)", unit: "4 x 200 g", basePrice: 65, discountRange: [5, 18], specType: "Deodorizer", specValue: "Pudina & Neem Removes Food Odors" },
    { namePattern: "Kraft Lime Grease Dissolver Liquid", unit: "750 ml Bottle", basePrice: 170, discountRange: [10, 25], specType: "Active Matter", specValue: "High Active Lime Surfactants Gentle Hands" },
    { namePattern: "10x Power Plus Toilet Disinfectant Cleaner", unit: "1 L Bottle", basePrice: 195, discountRange: [8, 22], specType: "Germ Kill", specValue: "Kills 99.9% Bacteria, Removes Yellow Stains" },
    { namePattern: "Floral Surface & Floor Disinfectant Cleaner", unit: "2 L Bottle", basePrice: 360, discountRange: [10, 25], specType: "Floor Safety", specValue: "Safe on Marble, Granite, Tiles & Wood" },
    { namePattern: "Pine Fragrance Disinfectant Floor Cleaner", unit: "1 L Bottle", basePrice: 190, discountRange: [10, 22], specType: "Freshness", specValue: "Long Lasting Natural Pine Clean Scent" },
    { namePattern: "Ultra Shine Glass & Mirror Cleaner Spray", unit: "500 ml Trigger", basePrice: 105, discountRange: [8, 20], specType: "Streak-Free", specValue: "Fast Evaporating Lint-Free Formula" },
    { namePattern: "Antiseptic Disinfectant Liquid Original", unit: "1 L Bottle", basePrice: 345, discountRange: [6, 18], specType: "Hygiene", specValue: "Chloroxylenol Medical Grade Protection" },
    { namePattern: "Automatic Room Spray Refill Lavender", unit: "250 ml Can", basePrice: 280, discountRange: [10, 25], specType: "Duration", specValue: "2,400 Fragrance Sprays Up to 60 Days" },
    { namePattern: "Bathroom Pocket Fragrance Gel (3-Pack)", unit: "3 x 10 g", basePrice: 165, discountRange: [10, 25], specType: "Technology", specValue: "Slim Gel Slow Release Aromatics" },
    { namePattern: "Natural Camphor & Jasmine Air Freshener Block", unit: "100 g Block", basePrice: 65, discountRange: [8, 20], specType: "Natural", specValue: "Sublimating Air Neutralizing Blocks" },
    { namePattern: "Morning Fresh Fabric Softener Conditioner", unit: "860 ml Bottle", basePrice: 235, discountRange: [10, 22], specType: "Fabric Care", specValue: "Maintains Fiber Elasticity & Scent" },
    { namePattern: "Lily & Soft Almond Touch Fabric Conditioner", unit: "860 ml Bottle", basePrice: 245, discountRange: [10, 22], specType: "Softness", specValue: "Anti-Wrinkle Static Free Touch" },
    { namePattern: "Heavy Duty Kitchen Scrub Sponge (3-Pack)", unit: "3 Pcs Pack", basePrice: 75, discountRange: [5, 18], specType: "Abrasive", specValue: "Stain-Fighter Nylon Web Sponge" },
    { namePattern: "Super Absorbent Microfiber Dusting Cloths", unit: "4 Pcs Pack", basePrice: 180, discountRange: [12, 28], specType: "Fiber Count", specValue: "380 GSM Traps Dirt Without Scratching" },
    { namePattern: "Multipurpose Cellulose Sponge Wipes", unit: "5 Pcs Pack", basePrice: 160, discountRange: [10, 25], specType: "Absorption", specValue: "Absorbs 10x Its Weight In Liquid" },
    { namePattern: "Twin Bucket 360 Spin Mop with Steel Wringer", unit: "1 Full Set", basePrice: 1290, discountRange: [15, 35], specType: "Mechanism", specValue: "Durable Stainless Steel Spin Drum & Rod" },
    { namePattern: "Spin Mop Microfiber Round Refill Heads", unit: "2 Pcs Pack", basePrice: 240, discountRange: [10, 25], specType: "Compatibility", specValue: "Universal Snap-On Microfiber Loops" },
    { namePattern: "No-Dust Polypropylene Floor Broom", unit: "1 Pc", basePrice: 180, discountRange: [10, 22], specType: "Dust Shedding", specValue: "Zero Grass Fallout Long Handle" },
    { namePattern: "Wide Rubber Floor Wiper with Telescopic Pipe", unit: "1 Pc", basePrice: 220, discountRange: [10, 20], specType: "Blade", specValue: "High Density EVA Water Sweeper Blade" },
    { namePattern: "2-Ply Soft Touch Facial Tissues Box", unit: "200 Pulls Box", basePrice: 85, discountRange: [10, 25], specType: "Ply", specValue: "100% Virgin Wood Pulp Ultra Soft" },
    { namePattern: "Strong Kitchen Towel Paper Rolls (2-Pack)", unit: "2 Rolls (120 Pulls)", basePrice: 130, discountRange: [10, 22], specType: "Oil Absorption", specValue: "Embossed Pockets Absorb Oil & Gravy" },
    { namePattern: "Soft 3-Ply Toilet Tissue Rolls (6-Pack)", unit: "6 Rolls Pack", basePrice: 220, discountRange: [10, 25], specType: "Solubility", specValue: "Biodegradable Clog-Free Flushable" },
    { namePattern: "Biodegradable Medium Garbage Bags (Roll of 30)", unit: "Roll of 30 (19x21 in)", basePrice: 99, discountRange: [10, 25], specType: "Eco-Friendly", specValue: "Oxo-Biodegradable With Drawstring Tie" },
    { namePattern: "Heavy Duty Large Garbage Bags (Roll of 30)", unit: "Roll of 30 (24x32 in)", basePrice: 145, discountRange: [10, 25], specType: "Leak Proof", specValue: "Star-Sealed Bottom Heavy Kitchen Waste" },
    { namePattern: "Ultra Mosquito Vaporizer Machine + Refill", unit: "1 Pack Combo", basePrice: 120, discountRange: [5, 18], specType: "Coverage", specValue: "Dual Mode High Protection Vapors" },
    { namePattern: "Mosquito Vaporizer Liquid Refill (Twin Pack)", unit: "2 x 45 ml", basePrice: 155, discountRange: [8, 20], specType: "Duration", specValue: "60 Nights x 2 Continuous Protection" },
    { namePattern: "Natural Herbal Mosquito Repellent Agarbatti", unit: "10 Sticks Pack", basePrice: 40, discountRange: [5, 15], specType: "Aroma", specValue: "Citronella & Lemongrass Non-Toxic Smoke" },
    { namePattern: "Kala Flying Insect Killer Aerosol Spray", unit: "625 ml Can", basePrice: 260, discountRange: [10, 22], specType: "Target", specValue: "Instant Knockdown of Mosquitoes & Flies" },
    { namePattern: "Lal Cockroach Killer Spray with Deep Nozzle", unit: "625 ml Can", basePrice: 275, discountRange: [10, 22], specType: "Reach", specValue: "Special Thin Wand for Wall Cracks & Sinks" },
    { namePattern: "Cockroach Bait Gel Syringe Applicator", unit: "20 g Syringe", basePrice: 145, discountRange: [10, 25], specType: "Eradication", specValue: "Dot Application Nest Elimination Formula" },
    { namePattern: "Antiseptic Germ Protection Liquid Handwash", unit: "1.5 L Refill", basePrice: 185, discountRange: [10, 25], specType: "Moisturizer", specValue: "pH Balanced With Pure Glycerin" },
    { namePattern: "Moisture Shield Foaming Handwash Pump", unit: "250 ml Pump", basePrice: 110, discountRange: [10, 22], specType: "Foam", specValue: "Micro-Bubble Rich Aloe Vera Cleansing" },
    { namePattern: "Multipurpose Antibacterial Disinfectant Wipes", unit: "80 Wipes Tub", basePrice: 199, discountRange: [15, 30], specType: "Convenience", specValue: "Alcohol-Free Disinfects Desks & Handles" },
    { namePattern: "Bleach Toilet Power Cleaner Tablets", unit: "4 Tablets Pack", basePrice: 120, discountRange: [10, 22], specType: "Cistern Drop", specValue: "Continuous Blue Water Bowl Cleaning" },
    { namePattern: "Drain Clog Remover Cleansing Crystals", unit: "500 g Tub", basePrice: 150, discountRange: [10, 25], specType: "Action", specValue: "Dissolves Hair, Grease & Soap Scum" },
    { namePattern: "Stainless Steel Wire Scrubber (4-Pack)", unit: "4 Pcs Pack", basePrice: 55, discountRange: [5, 20], specType: "Material", specValue: "Rust-Resistant Spiral Curled Steel" },
    { namePattern: "Naphthalene Balls Snow White Pure", unit: "200 g Pouch", basePrice: 45, discountRange: [5, 15], specType: "Protection", specValue: "Protects Woolens & Books from Insects" },
    { namePattern: "Silica Gel Moisture Absorber Pouches", unit: "10 x 10 g", basePrice: 85, discountRange: [10, 20], specType: "Humidity", specValue: "Desiccant Wardrobe Moisture Guard" },
    { namePattern: "Hanging Wardrobe Dehumidifier Bag", unit: "200 g Bag", basePrice: 95, discountRange: [10, 25], specType: "Collection", specValue: "Absorbs Air Dampness Traps In Lower Bag" },
    { namePattern: "Eco-Friendly Dishwasher Detergent Tablets", unit: "30 Tablets Pack", basePrice: 450, discountRange: [12, 28], specType: "All In 1", specValue: "Salt + Rinse Aid + Glass Protection" },
    { namePattern: "Dishwasher Rinse Aid Shine Booster", unit: "400 ml Bottle", basePrice: 220, discountRange: [10, 22], specType: "Drying", specValue: "Spotless Crystal Clear Quick Drying" },
    { namePattern: "Oven & Chimney Heavy Grease Cleaner Spray", unit: "500 ml Spray", basePrice: 260, discountRange: [12, 28], specType: "Degreaser", specValue: "Dissolves Baked Grease and Burnt Oil" },
    { namePattern: "Tile & Ceramic Grout Whitening Cleaner", unit: "500 ml Bottle", basePrice: 175, discountRange: [10, 25], specType: "Grout", specValue: "Removes Water Scale & Fungus Stains" },
    { namePattern: "Copper & Brass Utensil Cleaning Powder", unit: "200 g Tub", basePrice: 60, discountRange: [5, 18], specType: "Shine", specValue: "Instant Non-Scratch Mirror Polish" },
    { namePattern: "Shoe Care Instant Shine Sponge Neutral", unit: "1 Pc", basePrice: 65, discountRange: [5, 18], specType: "Leather Care", specValue: "Silicone Infused Quick Buff Sponge" },
    { namePattern: "Complete Mega Home Deep-Cleaning Kit", unit: "1 Hamper Box", basePrice: 799, discountRange: [15, 30], specType: "Assortment", specValue: "Detergent, Floor Cleaner, Dish Gel & Mop" },
  ]
};

// Deterministic Pseudo Random Number Generator for consistency
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// Global cached products catalog
let _cachedProducts: Product[] | null = null;

export function getAllProducts(): Product[] {
  if (_cachedProducts) return _cachedProducts;

  const products: Product[] = [];
  let globalIndex = 0;

  CATEGORIES.forEach((category) => {
    const categoryBrands = BRANDS.filter((b) => b.categoryId === category.id);
    const templates = CATEGORY_TEMPLATES[category.id];
    const imagePool = CATEGORY_IMAGES[category.id];

    categoryBrands.forEach((brand, brandIdx) => {
      templates.forEach((tmpl, tmplIdx) => {
        globalIndex++;
        const seed = globalIndex * 31 + brandIdx * 17 + tmplIdx * 13;
        const rand1 = seededRandom(seed);
        const rand2 = seededRandom(seed + 1);
        const rand3 = seededRandom(seed + 2);
        const rand4 = seededRandom(seed + 3);

        const discountMin = tmpl.discountRange[0];
        const discountMax = tmpl.discountRange[1];
        const discountPercentage = Math.round(discountMin + rand1 * (discountMax - discountMin));
        
        // Price variation based on brand
        const priceMultiplier = 0.9 + (brandIdx % 5) * 0.05;
        const regularPrice = Math.round(tmpl.basePrice * priceMultiplier);
        const discountedPrice = Math.round(regularPrice * (1 - discountPercentage / 100));

        const rating = Number((4.1 + rand2 * 0.85).toFixed(1));
        const reviewCount = Math.floor(45 + rand3 * 480);
        const stockCount = Math.floor(15 + rand4 * 120);

        // Pick distinct image from high-res category pool
        const primaryImageIndex = (brandIdx * 3 + tmplIdx) % imagePool.length;
        const secondaryImageIndex = (primaryImageIndex + 1) % imagePool.length;
        const tertiaryImageIndex = (primaryImageIndex + 2) % imagePool.length;

        const primaryImage = imagePool[primaryImageIndex];
        const gallery = [
          primaryImage,
          imagePool[secondaryImageIndex],
          imagePool[tertiaryImageIndex],
          category.bannerImage
        ];

        const fullName = `${brand.name} ${tmpl.namePattern} (${tmpl.unit})`;
        const id = `RK-${category.id.slice(0, 3).toUpperCase()}-${String(globalIndex).padStart(5, '0')}`;
        const slug = `${brand.id}-${tmpl.namePattern.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${id.toLowerCase()}`;

        const isBestSeller = (tmplIdx % 7 === 0) || (brandIdx % 4 === 0);
        const isNewArrival = (tmplIdx % 9 === 0) || (brandIdx % 5 === 2);
        const isTrending = (tmplIdx % 6 === 0) || (brandIdx % 3 === 1);
        const isDailyDeal = discountPercentage >= 20;

        const product: Product = {
          id,
          name: fullName,
          slug,
          categoryId: category.id,
          brandId: brand.id,
          brandName: brand.name,
          regularPrice,
          discountedPrice,
          discountPercentage,
          rating,
          reviewCount,
          image: primaryImage,
          gallery,
          unit: tmpl.unit,
          inStock: true,
          stockCount,
          isBestSeller,
          isNewArrival,
          isTrending,
          isDailyDeal,
          description: `Experience the exceptional quality of ${fullName}. Hand-selected and sourced directly under RK Online Supermarket's stringent 5-point quality benchmark. Whether stocking your daily kitchen pantry or enjoying wholesome culinary meals, this item delivers authentic taste, freshness, and uncompromising hygiene. Packaged in certified food-grade recyclable material to lock in natural freshness and flavor.`,
          specifications: {
            "Pack Size / Unit": tmpl.unit,
            "Brand / Supplier": brand.name,
            [tmpl.specType]: tmpl.specValue,
            "Quality Grade": "Grade A Supermarket Quality",
            "Sourcing Hub": brand.origin,
            "Storage Advice": category.id === 'fruits' || category.id === 'vegetables' || category.id === 'dairy' ? "Store in chilled refrigeration below 4°C" : "Store in cool, dry place away from direct sunlight",
            "Return Guarantee": "100% Replacement or Refund at Doorstep",
            "FSSAI / Quality Standard": "Compliant with RK Purity Assurance"
          },
          origin: brand.origin,
          storageInstructions: category.id === 'fruits' || category.id === 'vegetables' || category.id === 'dairy' ? "Keep refrigerated" : "Cool & Dry Place"
        };

        products.push(product);
      });
    });
  });

  _cachedProducts = products;
  return products;
}

// Efficient query helpers
export function getProductById(id: string): Product | undefined {
  const all = getAllProducts();
  return all.find((p) => p.id === id || p.slug === id);
}

export function getProductsByCategory(categoryId: CategoryId, limit?: number): Product[] {
  const all = getAllProducts();
  const filtered = all.filter((p) => p.categoryId === categoryId);
  return limit ? filtered.slice(0, limit) : filtered;
}

export function getProductsByBrand(brandId: string, limit?: number): Product[] {
  const all = getAllProducts();
  const filtered = all.filter((p) => p.brandId === brandId);
  return limit ? filtered.slice(0, limit) : filtered;
}

export function getFeaturedProducts(limit = 12): Product[] {
  const all = getAllProducts();
  return all.filter((p) => p.isBestSeller).slice(0, limit);
}

export function getDailyDeals(limit = 8): Product[] {
  const all = getAllProducts();
  return all.filter((p) => p.isDailyDeal).slice(0, limit);
}

export function getTrendingProducts(limit = 10): Product[] {
  const all = getAllProducts();
  return all.filter((p) => p.isTrending).slice(0, limit);
}

export function getNewArrivals(limit = 8): Product[] {
  const all = getAllProducts();
  return all.filter((p) => p.isNewArrival).slice(0, limit);
}
