// Beauty section data with unique products per category

export const beautyCategories = [
  { id: "makeup", name: "Makeup" },
  { id: "skincare", name: "Skincare" },
  { id: "premium", name: "Premium Beauty" },
  { id: "lipsticks", name: "Lipsticks" },
  { id: "eyemakeup", name: "Eye Makeup" },
  { id: "face", name: "Face" }
];

export const beautyProducts = {
  makeup: [
    {
      id: "mk1",
      name: "Waterproof Mascara",
      brand: "Maybelline",
      price: 599,
      originalPrice: 899,
      discount: 33,
      rating: 4.3,
      ratingCount: 8547,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=600&fit=crop",
      shade: "Black"
    },
    {
      id: "mk2",
      name: "HD Foundation Stick",
      brand: "L'Oreal Paris",
      price: 1299,
      originalPrice: 1899,
      discount: 32,
      rating: 4.2,
      ratingCount: 3241,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=600&fit=crop",
      shade: "Medium Beige"
    },
    {
      id: "mk3",
      name: "Compact Powder",
      brand: "Lakme",
      price: 449,
      originalPrice: 699,
      discount: 36,
      rating: 4.1,
      ratingCount: 5632,
      image: "https://images.unsplash.com/photo-1583241800698-9c2e0c4b8e8e?w=400&h=600&fit=crop",
      shade: "Natural"
    },
    {
      id: "mk4",
      name: "Liquid Eyeliner",
      brand: "Revlon",
      price: 799,
      originalPrice: 1199,
      discount: 33,
      rating: 4.4,
      ratingCount: 2876,
      image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=600&fit=crop",
      shade: "Jet Black"
    },
    {
      id: "mk5",
      name: "Bronzer Palette",
      brand: "Nykaa Cosmetics",
      price: 899,
      originalPrice: 1399,
      discount: 36,
      rating: 4.2,
      ratingCount: 1987,
      image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=600&fit=crop",
      shade: "Sun-Kissed"
    },
    {
      id: "mk6",
      name: "Setting Spray",
      brand: "Urban Decay",
      price: 2199,
      originalPrice: 2999,
      discount: 27,
      rating: 4.6,
      ratingCount: 4321,
      image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=600&fit=crop",
      shade: "All Skin Tones"
    },
    {
      id: "mk7",
      name: "Lip & Cheek Tint",
      brand: "Benefit",
      price: 1599,
      originalPrice: 2299,
      discount: 30,
      rating: 4.3,
      ratingCount: 3654,
      image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=600&fit=crop",
      shade: "Rose Pink"
    },
    {
      id: "mk8",
      name: "Contouring Kit",
      brand: "Anastasia Beverly Hills",
      price: 3299,
      originalPrice: 4599,
      discount: 28,
      rating: 4.5,
      ratingCount: 2143,
      image: "https://images.unsplash.com/photo-1583241800698-9c2e0c4b8e8e?w=400&h=600&fit=crop",
      shade: "Medium to Deep"
    }
  ],

  skincare: [
    {
      id: "sk1",
      name: "Vitamin C Serum",
      brand: "The Ordinary",
      price: 1299,
      originalPrice: 1899,
      discount: 32,
      rating: 4.4,
      ratingCount: 12547,
      image: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=400&h=600&fit=crop",
      shade: "All Skin Types"
    },
    {
      id: "sk2",
      name: "Hyaluronic Acid Moisturizer",
      brand: "Cetaphil",
      price: 899,
      originalPrice: 1299,
      discount: 31,
      rating: 4.3,
      ratingCount: 8765,
      image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=600&fit=crop",
      shade: "Fragrance Free"
    },
    {
      id: "sk3",
      name: "Niacinamide Face Wash",
      brand: "Neutrogena",
      price: 349,
      originalPrice: 499,
      discount: 30,
      rating: 4.2,
      ratingCount: 15432,
      image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=600&fit=crop",
      shade: "Oil Control"
    },
    {
      id: "sk4",
      name: "Anti-Aging Night Cream",
      brand: "Olay",
      price: 1599,
      originalPrice: 2299,
      discount: 30,
      rating: 4.1,
      ratingCount: 6789,
      image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=600&fit=crop",
      shade: "Mature Skin"
    },
    {
      id: "sk5",
      name: "Turmeric Face Pack",
      brand: "Himalaya",
      price: 199,
      originalPrice: 299,
      discount: 33,
      rating: 4.0,
      ratingCount: 9876,
      image: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=400&h=600&fit=crop",
      shade: "Natural Glow"
    },
    {
      id: "sk6",
      name: "Retinol Serum",
      brand: "Paula's Choice",
      price: 2499,
      originalPrice: 3499,
      discount: 29,
      rating: 4.5,
      ratingCount: 4321,
      image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=600&fit=crop",
      shade: "Night Treatment"
    },
    {
      id: "sk7",
      name: "Sunscreen SPF 50",
      brand: "La Roche-Posay",
      price: 1899,
      originalPrice: 2699,
      discount: 30,
      rating: 4.4,
      ratingCount: 7654,
      image: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=400&h=600&fit=crop",
      shade: "Broad Spectrum"
    },
    {
      id: "sk8",
      name: "Rose Water Toner",
      brand: "Kama Ayurveda",
      price: 699,
      originalPrice: 999,
      discount: 30,
      rating: 4.2,
      ratingCount: 5432,
      image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=600&fit=crop",
      shade: "Pure Rose"
    }
  ],

  premium: [
    {
      id: "pr1",
      name: "24K Gold Face Mask",
      brand: "Charlotte Tilbury",
      price: 8999,
      originalPrice: 12999,
      discount: 31,
      rating: 4.7,
      ratingCount: 1234,
      image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=600&fit=crop",
      shade: "Luxury Treatment"
    },
    {
      id: "pr2",
      name: "Diamond Radiance Serum",
      brand: "La Prairie",
      price: 15999,
      originalPrice: 22999,
      discount: 30,
      rating: 4.8,
      ratingCount: 567,
      image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=600&fit=crop",
      shade: "Anti-Aging"
    },
    {
      id: "pr3",
      name: "Luxury Lipstick Set",
      brand: "Tom Ford",
      price: 12999,
      originalPrice: 17999,
      discount: 28,
      rating: 4.6,
      ratingCount: 987,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=600&fit=crop",
      shade: "Signature Collection"
    },
    {
      id: "pr4",
      name: "Platinum Eye Cream",
      brand: "SK-II",
      price: 9999,
      originalPrice: 13999,
      discount: 29,
      rating: 4.5,
      ratingCount: 1456,
      image: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=400&h=600&fit=crop",
      shade: "Firming"
    },
    {
      id: "pr5",
      name: "Caviar Moisturizer",
      brand: "La Mer",
      price: 18999,
      originalPrice: 25999,
      discount: 27,
      rating: 4.9,
      ratingCount: 432,
      image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=600&fit=crop",
      shade: "Intensive Repair"
    },
    {
      id: "pr6",
      name: "Ruby Foundation",
      brand: "Fenty Beauty",
      price: 4999,
      originalPrice: 6999,
      discount: 29,
      rating: 4.4,
      ratingCount: 2345,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=600&fit=crop",
      shade: "40 Shades"
    },
    {
      id: "pr7",
      name: "Velvet Matte Lipstick",
      brand: "MAC",
      price: 2199,
      originalPrice: 2999,
      discount: 27,
      rating: 4.3,
      ratingCount: 3456,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=600&fit=crop",
      shade: "Ruby Woo"
    },
    {
      id: "pr8",
      name: "Illuminating Powder",
      brand: "Hourglass",
      price: 6999,
      originalPrice: 9999,
      discount: 30,
      rating: 4.6,
      ratingCount: 1789,
      image: "https://images.unsplash.com/photo-1583241800698-9c2e0c4b8e8e?w=400&h=600&fit=crop",
      shade: "Ethereal Light"
    }
  ],

  lipsticks: [
    {
      id: "lp1",
      name: "Matte Liquid Lipstick",
      brand: "Sugar Cosmetics",
      price: 799,
      originalPrice: 1199,
      discount: 33,
      rating: 4.2,
      ratingCount: 6789,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=600&fit=crop",
      shade: "Berry Blast"
    },
    {
      id: "lp2",
      name: "Nude Pink Lipstick",
      brand: "Lakme Absolute",
      price: 649,
      originalPrice: 899,
      discount: 28,
      rating: 4.1,
      ratingCount: 8765,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=600&fit=crop",
      shade: "Nude Rose"
    },
    {
      id: "lp3",
      name: "Bold Red Lip Color",
      brand: "MAC",
      price: 1899,
      originalPrice: 2599,
      discount: 27,
      rating: 4.4,
      ratingCount: 4321,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=600&fit=crop",
      shade: "Russian Red"
    },
    {
      id: "lp4",
      name: "Glossy Lip Tint",
      brand: "Maybelline",
      price: 499,
      originalPrice: 699,
      discount: 29,
      rating: 4.0,
      ratingCount: 9876,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=600&fit=crop",
      shade: "Cherry Pop"
    },
    {
      id: "lp5",
      name: "Velvet Crayon Lipstick",
      brand: "Nykaa Cosmetics",
      price: 599,
      originalPrice: 899,
      discount: 33,
      rating: 4.3,
      ratingCount: 5432,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=600&fit=crop",
      shade: "Mauve Magic"
    },
    {
      id: "lp6",
      name: "Hydrating Lip Balm",
      brand: "Burt's Bees",
      price: 399,
      originalPrice: 599,
      discount: 33,
      rating: 4.2,
      ratingCount: 12345,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=600&fit=crop",
      shade: "Natural Tint"
    },
    {
      id: "lp7",
      name: "Liquid Lip Gloss",
      brand: "Fenty Beauty",
      price: 1299,
      originalPrice: 1799,
      discount: 28,
      rating: 4.5,
      ratingCount: 3456,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=600&fit=crop",
      shade: "Fenty Glow"
    },
    {
      id: "lp8",
      name: "Long Lasting Lipstick",
      brand: "Revlon",
      price: 899,
      originalPrice: 1299,
      discount: 31,
      rating: 4.1,
      ratingCount: 7654,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=600&fit=crop",
      shade: "Wine Berry"
    }
  ],

  eyemakeup: [
    {
      id: "em1",
      name: "Waterproof Eyeliner",
      brand: "Lakme Eyeconic",
      price: 449,
      originalPrice: 649,
      discount: 31,
      rating: 4.2,
      ratingCount: 8765,
      image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=600&fit=crop",
      shade: "Deep Black"
    },
    {
      id: "em2",
      name: "Smokey Eye Palette",
      brand: "Blue Heaven",
      price: 799,
      originalPrice: 1199,
      discount: 33,
      rating: 4.1,
      ratingCount: 5432,
      image: "https://images.unsplash.com/photo-1583241800698-9c2e0c4b8e8e?w=400&h=600&fit=crop",
      shade: "12 Shades"
    },
    {
      id: "em3",
      name: "Volume Mascara",
      brand: "Maybelline",
      price: 699,
      originalPrice: 999,
      discount: 30,
      rating: 4.3,
      ratingCount: 9876,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=600&fit=crop",
      shade: "Blackest Black"
    },
    {
      id: "em4",
      name: "Eyebrow Pencil",
      brand: "Insight Cosmetics",
      price: 299,
      originalPrice: 449,
      discount: 33,
      rating: 4.0,
      ratingCount: 6789,
      image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=600&fit=crop",
      shade: "Dark Brown"
    },
    {
      id: "em5",
      name: "Glitter Eyeshadow",
      brand: "Huda Beauty",
      price: 1599,
      originalPrice: 2299,
      discount: 30,
      rating: 4.4,
      ratingCount: 3456,
      image: "https://images.unsplash.com/photo-1583241800698-9c2e0c4b8e8e?w=400&h=600&fit=crop",
      shade: "Rose Gold"
    },
    {
      id: "em6",
      name: "Eye Primer",
      brand: "Urban Decay",
      price: 1899,
      originalPrice: 2699,
      discount: 30,
      rating: 4.5,
      ratingCount: 2345,
      image: "https://images.unsplash.com/photo-1583241800698-9c2e0c4b8e8e?w=400&h=600&fit=crop",
      shade: "Original"
    },
    {
      id: "em7",
      name: "Kajal Stick",
      brand: "Lakme",
      price: 199,
      originalPrice: 299,
      discount: 33,
      rating: 4.1,
      ratingCount: 15432,
      image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=600&fit=crop",
      shade: "Intense Black"
    },
    {
      id: "em8",
      name: "False Eyelashes",
      brand: "Ardell",
      price: 599,
      originalPrice: 899,
      discount: 33,
      rating: 4.2,
      ratingCount: 4321,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=600&fit=crop",
      shade: "Natural Volume"
    }
  ],

  face: [
    {
      id: "fc1",
      name: "BB Cream SPF 30",
      brand: "Maybelline Fit Me",
      price: 599,
      originalPrice: 899,
      discount: 33,
      rating: 4.2,
      ratingCount: 8765,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=600&fit=crop",
      shade: "Natural Beige"
    },
    {
      id: "fc2",
      name: "Concealer Stick",
      brand: "Lakme 9to5",
      price: 449,
      originalPrice: 649,
      discount: 31,
      rating: 4.1,
      ratingCount: 6789,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=600&fit=crop",
      shade: "Fair"
    },
    {
      id: "fc3",
      name: "Blush & Highlighter Duo",
      brand: "Colorbar",
      price: 899,
      originalPrice: 1299,
      discount: 31,
      rating: 4.3,
      ratingCount: 4321,
      image: "https://images.unsplash.com/photo-1583241800698-9c2e0c4b8e8e?w=400&h=600&fit=crop",
      shade: "Rose Gold"
    },
    {
      id: "fc4",
      name: "Liquid Foundation",
      brand: "L'Oreal Paris",
      price: 1199,
      originalPrice: 1699,
      discount: 29,
      rating: 4.2,
      ratingCount: 9876,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=600&fit=crop",
      shade: "Ivory"
    },
    {
      id: "fc5",
      name: "Setting Powder",
      brand: "Nykaa Cosmetics",
      price: 699,
      originalPrice: 999,
      discount: 30,
      rating: 4.0,
      ratingCount: 5432,
      image: "https://images.unsplash.com/photo-1583241800698-9c2e0c4b8e8e?w=400&h=600&fit=crop",
      shade: "Translucent"
    },
    {
      id: "fc6",
      name: "Contour Palette",
      brand: "Anastasia Beverly Hills",
      price: 2999,
      originalPrice: 4199,
      discount: 29,
      rating: 4.5,
      ratingCount: 2345,
      image: "https://images.unsplash.com/photo-1583241800698-9c2e0c4b8e8e?w=400&h=600&fit=crop",
      shade: "Light to Medium"
    },
    {
      id: "fc7",
      name: "Primer Serum",
      brand: "Smashbox",
      price: 1899,
      originalPrice: 2699,
      discount: 30,
      rating: 4.4,
      ratingCount: 3456,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=600&fit=crop",
      shade: "Photo Finish"
    },
    {
      id: "fc8",
      name: "Tinted Moisturizer",
      brand: "NARS",
      price: 3299,
      originalPrice: 4599,
      discount: 28,
      rating: 4.3,
      ratingCount: 1789,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=600&fit=crop",
      shade: "Light 2"
    }
  ]
};