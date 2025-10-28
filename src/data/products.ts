import sakuraFaceMask from "@/assets/products/sakura-face-mask.jpg";
import greenTeaSet from "@/assets/products/green-tea-set.jpg";
import collagenSupplement from "@/assets/products/collagen-supplement.jpg";
import japaneseShampoo from "@/assets/products/japanese-shampoo.jpg";
import matchaPowder from "@/assets/products/matcha-powder.jpg";
import painReliefPatches from "@/assets/products/pain-relief-patches.jpg";
import mensGroomingKit from "@/assets/products/mens-grooming-kit.jpg";
import babyCareSet from "@/assets/products/baby-care-set.jpg";
import sakePremium from "@/assets/products/sake-premium.jpg";
import hairGrowthSerum from "@/assets/products/hair-growth-serum.jpg";
import dentalCareKit from "@/assets/products/dental-care-kit.jpg";
import traditionalToys from "@/assets/products/traditional-toys.jpg";
import facialSerum from "@/assets/products/facial-serum.jpg";
import sunscreen from "@/assets/products/sunscreen.jpg";
import riceCleanser from "@/assets/products/rice-cleanser.jpg";
import vitaminCSerum from "@/assets/products/vitamin-c-serum.jpg";
import eyeCream from "@/assets/products/eye-cream.jpg";
import omega3Supplement from "@/assets/products/omega3-supplement.jpg";
import multivitamin from "@/assets/products/multivitamin.jpg";
import greenTeaExtract from "@/assets/products/green-tea-extract.jpg";
import senchaTea from "@/assets/products/sencha-tea.jpg";
import hojichaTea from "@/assets/products/hojicha-tea.jpg";
import mensFaceWash from "@/assets/products/mens-face-wash.jpg";
import mensMoisturizer from "@/assets/products/mens-moisturizer.jpg";
import babyLotion from "@/assets/products/baby-lotion.jpg";
import babyShampoo from "@/assets/products/baby-shampoo.jpg";

export interface Product {
  id: number;
  name: string;
  price: number;
  rating: number;
  image: string;
  category: string;
  description: string;
  features: string[];
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Premium Green Tea Set",
    price: 29.99,
    rating: 4.8,
    image: greenTeaSet,
    category: "Food & Drink",
    description: "Traditional Japanese green tea set with elegant ceramic teapot and cups. Perfect for authentic tea ceremonies.",
    features: ["Ceramic material", "Includes teapot and 4 cups", "Traditional design", "Gift box included"],
    inStock: true,
  },
  {
    id: 2,
    name: "Sakura Face Mask",
    price: 24.99,
    rating: 4.9,
    image: sakuraFaceMask,
    category: "Beauty",
    description: "Luxurious cherry blossom face mask infused with natural sakura extract for radiant, hydrated skin.",
    features: ["Natural sakura extract", "Hydrating formula", "Suitable for all skin types", "Pack of 5 masks"],
    inStock: true,
  },
  {
    id: 3,
    name: "Collagen Supplement",
    price: 34.99,
    rating: 4.7,
    image: collagenSupplement,
    category: "Health",
    description: "Premium collagen supplement for youthful skin, strong nails, and healthy joints.",
    features: ["Marine collagen", "30-day supply", "Easy to absorb", "No artificial additives"],
    inStock: true,
  },
  {
    id: 4,
    name: "Japanese Shampoo",
    price: 19.99,
    rating: 4.6,
    image: japaneseShampoo,
    category: "Beauty",
    description: "Botanical shampoo with natural ingredients for soft, healthy, and shiny hair.",
    features: ["Botanical extracts", "Sulfate-free", "500ml bottle", "Fresh scent"],
    inStock: true,
  },
  {
    id: 5,
    name: "Matcha Powder",
    price: 39.99,
    rating: 5.0,
    image: matchaPowder,
    category: "Food & Drink",
    description: "Premium ceremonial grade matcha powder from Kyoto. Rich in antioxidants and perfect for tea or cooking.",
    features: ["Ceremonial grade", "100g tin", "Organic certified", "Direct from Kyoto"],
    inStock: true,
  },
  {
    id: 6,
    name: "Pain Relief Patches",
    price: 14.99,
    rating: 4.5,
    image: painReliefPatches,
    category: "Health",
    description: "Effective pain relief patches for muscle aches, joint pain, and discomfort. Fast-acting formula.",
    features: ["20 patches included", "8-hour relief", "Easy to apply", "Cooling sensation"],
    inStock: true,
  },
  {
    id: 7,
    name: "Men's Grooming Kit",
    price: 44.99,
    rating: 4.8,
    image: mensGroomingKit,
    category: "Men's",
    description: "Complete grooming kit for modern men. Includes cleanser, moisturizer, and premium skincare products.",
    features: ["5-piece set", "All skin types", "Luxury packaging", "Gift-ready"],
    inStock: true,
  },
  {
    id: 8,
    name: "Baby Care Set",
    price: 32.99,
    rating: 4.9,
    image: babyCareSet,
    category: "Children's",
    description: "Gentle baby care set with natural ingredients. Safe and mild for delicate baby skin.",
    features: ["7-piece set", "Hypoallergenic", "Dermatologist tested", "Organic ingredients"],
    inStock: true,
  },
  {
    id: 9,
    name: "Sake Premium",
    price: 54.99,
    rating: 4.7,
    image: sakePremium,
    category: "Food & Drink",
    description: "Premium Japanese sake with smooth, refined taste. Perfect for special occasions.",
    features: ["720ml bottle", "Premium grade", "Smooth finish", "Serving suggestions included"],
    inStock: true,
  },
  {
    id: 10,
    name: "Hair Growth Serum",
    price: 49.99,
    rating: 4.6,
    image: hairGrowthSerum,
    category: "Beauty",
    description: "Advanced hair growth serum with natural ingredients to promote thicker, healthier hair.",
    features: ["30ml dropper bottle", "Clinically tested", "For all hair types", "Visible results in 8 weeks"],
    inStock: true,
  },
  {
    id: 11,
    name: "Dental Care Kit",
    price: 27.99,
    rating: 4.8,
    image: dentalCareKit,
    category: "Health",
    description: "Complete dental care kit for a bright, healthy smile. Includes toothbrush and premium care products.",
    features: ["5-piece kit", "Whitening formula", "Soft bristles", "Travel-friendly"],
    inStock: true,
  },
  {
    id: 12,
    name: "Traditional Toys",
    price: 22.99,
    rating: 4.9,
    image: traditionalToys,
    category: "Children's",
    description: "Authentic Japanese wooden toys with cultural designs. Educational and entertaining.",
    features: ["Handcrafted wood", "Safe materials", "Cultural designs", "Ages 3+"],
    inStock: true,
  },
  {
    id: 13,
    name: "Facial Serum",
    price: 44.99,
    rating: 4.8,
    image: facialSerum,
    category: "Beauty",
    description: "Luxurious facial serum with advanced formula for radiant, youthful skin.",
    features: ["30ml glass bottle", "Anti-aging formula", "Fast absorption", "Morning & night use"],
    inStock: true,
  },
  {
    id: 14,
    name: "Japanese Sunscreen SPF 50+",
    price: 18.99,
    rating: 4.7,
    image: sunscreen,
    category: "Beauty",
    description: "Lightweight sunscreen with high protection. Non-greasy and perfect for daily use.",
    features: ["SPF 50+ PA++++", "100ml bottle", "Water-resistant", "No white cast"],
    inStock: true,
  },
  {
    id: 15,
    name: "Rice Bran Cleanser",
    price: 21.99,
    rating: 4.6,
    image: riceCleanser,
    category: "Beauty",
    description: "Traditional rice bran powder cleanser for gentle exfoliation and brightening.",
    features: ["Natural ingredients", "100g pouch", "Exfoliating", "Brightening effect"],
    inStock: true,
  },
  {
    id: 16,
    name: "Vitamin C Serum",
    price: 36.99,
    rating: 4.9,
    image: vitaminCSerum,
    category: "Beauty",
    description: "Brightening vitamin C serum to reduce dark spots and even skin tone.",
    features: ["20% Vitamin C", "30ml amber bottle", "Brightening", "Antioxidant-rich"],
    inStock: true,
  },
  {
    id: 17,
    name: "Eye Cream",
    price: 42.99,
    rating: 4.8,
    image: eyeCream,
    category: "Beauty",
    description: "Luxurious anti-aging eye cream to reduce fine lines and dark circles.",
    features: ["20g jar", "Anti-aging", "Reduces puffiness", "Hydrating formula"],
    inStock: true,
  },
  {
    id: 18,
    name: "Omega-3 Fish Oil",
    price: 29.99,
    rating: 4.7,
    image: omega3Supplement,
    category: "Health",
    description: "Premium omega-3 supplement for heart and brain health.",
    features: ["60 capsules", "High EPA/DHA", "Mercury-free", "Easy to swallow"],
    inStock: true,
  },
  {
    id: 19,
    name: "Multivitamin Complex",
    price: 24.99,
    rating: 4.6,
    image: multivitamin,
    category: "Health",
    description: "Complete multivitamin formula with essential nutrients for daily health.",
    features: ["30-day supply", "20+ vitamins", "One daily tablet", "Energy boost"],
    inStock: true,
  },
  {
    id: 20,
    name: "Green Tea Extract",
    price: 26.99,
    rating: 4.8,
    image: greenTeaExtract,
    category: "Health",
    description: "Powerful green tea extract capsules for antioxidant support and metabolism boost.",
    features: ["60 capsules", "High EGCG", "Metabolism support", "Antioxidant-rich"],
    inStock: true,
  },
  {
    id: 21,
    name: "Sencha Green Tea",
    price: 16.99,
    rating: 4.9,
    image: senchaTea,
    category: "Food & Drink",
    description: "Premium sencha green tea leaves in elegant tin. Refreshing and healthy.",
    features: ["100g tin", "Premium grade", "Rich flavor", "Multiple steeps"],
    inStock: true,
  },
  {
    id: 22,
    name: "Hojicha Roasted Tea",
    price: 15.99,
    rating: 4.7,
    image: hojichaTea,
    category: "Food & Drink",
    description: "Aromatic roasted hojicha tea bags with warm, nutty flavor.",
    features: ["20 tea bags", "Roasted aroma", "Low caffeine", "Relaxing"],
    inStock: true,
  },
  {
    id: 23,
    name: "Men's Face Wash",
    price: 17.99,
    rating: 4.6,
    image: mensFaceWash,
    category: "Men's",
    description: "Deep cleansing face wash for men. Removes oil and impurities effectively.",
    features: ["150ml tube", "Deep cleansing", "Oil control", "Fresh feeling"],
    inStock: true,
  },
  {
    id: 24,
    name: "Men's Moisturizer",
    price: 34.99,
    rating: 4.8,
    image: mensMoisturizer,
    category: "Men's",
    description: "Lightweight moisturizer for men with anti-aging benefits.",
    features: ["100ml bottle", "Non-greasy", "Anti-aging", "All skin types"],
    inStock: true,
  },
  {
    id: 25,
    name: "Baby Lotion",
    price: 18.99,
    rating: 4.9,
    image: babyLotion,
    category: "Children's",
    description: "Gentle moisturizing lotion for baby's delicate skin.",
    features: ["400ml pump bottle", "Hypoallergenic", "Light fragrance", "Quick absorption"],
    inStock: true,
  },
  {
    id: 26,
    name: "Baby Shampoo",
    price: 16.99,
    rating: 4.8,
    image: babyShampoo,
    category: "Children's",
    description: "Tear-free baby shampoo with mild formula for gentle cleansing.",
    features: ["300ml bottle", "Tear-free", "pH balanced", "Mild formula"],
    inStock: true,
  },
];

export const categories = [
  "All Products",
  "Beauty",
  "Health",
  "Food & Drink",
  "Men's",
  "Children's",
];
