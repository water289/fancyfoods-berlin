export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  calories: number | null;
  prepTime: string;
  rating: number;
  tags: string[];
  image: string;
  chef_special: boolean;
}

export interface DrinkItem {
  id: string;
  name: string;
  price: number;
  tags: string[];
}

export const menuData = {
  starters: [
    {
      id: "s1",
      name: "Brandenburg Beet Carpaccio",
      description: "Thinly sliced roasted beetroot from local Brandenburg farms, whipped goat's cheese, candied walnuts, micro herbs, aged balsamic",
      price: 12.5,
      calories: 280,
      prepTime: "10 min",
      rating: 4.9,
      tags: ["vegetarian", "gluten-free"],
      image: "https://images.unsplash.com/photo-1547592180-85f173990554",
      chef_special: false,
    },
    {
      id: "s2",
      name: "Smoked Trout Blini",
      description: "House-smoked Mecklenburg trout, buckwheat blini, crème fraîche, dill oil, lemon caviar pearls",
      price: 14.0,
      calories: 320,
      prepTime: "12 min",
      rating: 4.8,
      tags: ["gluten-free", "fish"],
      image: "https://images.unsplash.com/photo-1519984388953-d2406bc725e1",
      chef_special: true,
    },
    {
      id: "s3",
      name: "Shared Bread Basket",
      description: "Freshly baked sourdough and pretzel rolls with cultured butter, smoked salt flakes, and whipped ricotta",
      price: 7.0,
      calories: 410,
      prepTime: "5 min",
      rating: 4.7,
      tags: ["vegetarian"],
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff",
      chef_special: false,
    },
    {
      id: "s4",
      name: "Burrata & Heirloom Tomato",
      description: "Creamy Pugliese burrata, summer heirloom tomatoes, Sicilian pistachio pesto, basil oil, fleur de sel",
      price: 13.5,
      calories: 340,
      prepTime: "8 min",
      rating: 4.9,
      tags: ["vegetarian", "gluten-free"],
      image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41",
      chef_special: false,
    },
  ] as MenuItem[],

  mains: [
    {
      id: "m1",
      name: "Slow-Braised Lamb Shoulder",
      description: "8-hour braised Märkisches Landschwein lamb, celeriac purée, crispy kale, pomegranate jus — a FancyFoods signature",
      price: 34.0,
      calories: 680,
      prepTime: "30 min",
      rating: 5.0,
      tags: ["gluten-free", "chef_special"],
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
      chef_special: true,
    },
    {
      id: "m2",
      name: "Pan-Seared Duck Breast",
      description: "Brandenburg duck breast, Puy lentils, red cabbage-cherry compote, confit leg croquette, herb jus",
      price: 31.0,
      calories: 620,
      prepTime: "25 min",
      rating: 4.9,
      tags: ["gluten-free"],
      image: "https://images.unsplash.com/photo-1432139509613-5c4255815697",
      chef_special: false,
    },
    {
      id: "m3",
      name: "Berliner Schnitzel — Modern",
      description: "Free-range veal schnitzel, lemon-caper butter, hand-cut fries, cucumber-dill salad — a Berlin classic, reimagined",
      price: 26.0,
      calories: 750,
      prepTime: "20 min",
      rating: 4.8,
      tags: [],
      image: "https://images.unsplash.com/photo-1595777216528-071e0127ccbf",
      chef_special: false,
    },
    {
      id: "m4",
      name: "North Sea Halibut",
      description: "Line-caught halibut fillet, saffron-mussel bisque, fennel confit, samphire, sourdough crisp",
      price: 36.0,
      calories: 490,
      prepTime: "22 min",
      rating: 4.9,
      tags: ["gluten-free", "fish"],
      image: "https://images.unsplash.com/photo-1519984388953-d2406bc725e1",
      chef_special: true,
    },
    {
      id: "m5",
      name: "Wagyu Smash Burger",
      description: "Double Wagyu patty, aged cheddar, caramelised onions, house pickles, truffle mayo, brioche bun, skin-on fries",
      price: 24.0,
      calories: 890,
      prepTime: "18 min",
      rating: 4.8,
      tags: [],
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
      chef_special: false,
    },
  ] as MenuItem[],

  plantForward: [
    {
      id: "p1",
      name: "Truffle Mushroom Risotto",
      description: "Arborio rice, foraged Bavarian porcini and chanterelles, truffle oil, Parmigiano Reggiano (vegan version available)",
      price: 22.0,
      calories: 540,
      prepTime: "20 min",
      rating: 4.9,
      tags: ["vegetarian", "gluten-free"],
      image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371",
      chef_special: true,
    },
    {
      id: "p2",
      name: "Spiced Cauliflower Steak",
      description: "Whole-roasted cauliflower, chermoula, chickpea purée, pomegranate seeds, almond dukkah — 100% vegan",
      price: 19.0,
      calories: 380,
      prepTime: "22 min",
      rating: 4.7,
      tags: ["vegan", "gluten-free"],
      image: "https://images.unsplash.com/photo-1615361200141-f45040f367be",
      chef_special: false,
    },
    {
      id: "p3",
      name: "Smoky Lentil & Beet Bowl",
      description: "Green Puy lentils, roasted beet, avocado cream, pickled red onion, tahini dressing, toasted seeds",
      price: 17.0,
      calories: 420,
      prepTime: "15 min",
      rating: 4.6,
      tags: ["vegan", "gluten-free"],
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
      chef_special: false,
    },
    {
      id: "p4",
      name: "Plant Paradise Tasting (3 courses)",
      description: "Chef's seasonal 3-course plant-forward tasting menu — changes weekly based on market availability. Ask your server.",
      price: 34.0,
      calories: null,
      prepTime: "45 min",
      rating: 5.0,
      tags: ["vegan", "gluten-free", "chef_special"],
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
      chef_special: true,
    },
  ] as MenuItem[],

  desserts: [
    {
      id: "d1",
      name: "Burnt Basque Cheesecake",
      description: "Our signature — creamy San Sebastián-style cheesecake, seasonal berry compote, crème fraîche",
      price: 9.5,
      calories: 520,
      prepTime: "5 min",
      rating: 5.0,
      tags: ["vegetarian"],
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad",
      chef_special: true,
    },
    {
      id: "d2",
      name: "Dark Chocolate Fondant",
      description: "Valrhona 70% dark chocolate, molten centre, salted caramel, vanilla bean ice cream, cocoa tuile",
      price: 10.0,
      calories: 610,
      prepTime: "12 min",
      rating: 4.9,
      tags: ["vegetarian"],
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c",
      chef_special: false,
    },
    {
      id: "d3",
      name: "Berlin Apple Strudel",
      description: "Crisp phyllo, Spreewald apple-cinnamon filling, raisin, rum cream, toasted hazelnuts — a city classic",
      price: 8.5,
      calories: 440,
      prepTime: "8 min",
      rating: 4.8,
      tags: ["vegetarian"],
      image: "https://images.unsplash.com/photo-1551024601-bec78aea704b",
      chef_special: false,
    },
  ] as MenuItem[],

  drinks: [
    { id: "dr1", name: "House Sparkling Water", price: 3.5, tags: ["vegan"] },
    { id: "dr2", name: "Fresh Pressed Juices (seasonal)", price: 5.5, tags: ["vegan"] },
    { id: "dr3", name: "Berliner Pilsner (draught)", price: 4.5, tags: ["vegan"] },
    { id: "dr4", name: "Natural Wine of the Week (glass)", price: 9.0, tags: ["vegan"] },
    { id: "dr5", name: "Curated Wine Pairing (3 courses)", price: 28.0, tags: ["vegan"] },
    { id: "dr6", name: "Espresso / Doppio", price: 2.8, tags: ["vegan"] },
    { id: "dr7", name: "Oat Milk Cappuccino", price: 4.2, tags: ["vegan"] },
    { id: "dr8", name: "Homemade Lemonade (Elderflower or Ginger)", price: 4.8, tags: ["vegan"] },
  ] as DrinkItem[],
};

export const allMenuItems = [
  ...menuData.starters,
  ...menuData.mains,
  ...menuData.plantForward,
  ...menuData.desserts,
];
