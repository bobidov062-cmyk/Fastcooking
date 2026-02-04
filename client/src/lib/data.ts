import saladImg from "@/assets/recipe-salad.jpg";
import soupImg from "@/assets/recipe-soup.jpg";
import salmonImg from "@/assets/recipe-salmon.jpg";
import dessertImg from "@/assets/recipe-dessert.jpg";

export type Recipe = {
  id: string;
  title: string;
  slug: string;
  category: string;
  image: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  difficulty: "Easy" | "Medium" | "Hard";
  calories: number;
  description: string;
  ingredients: string[];
  instructions: { step: number; text: string }[];
  nutrition: { label: string; value: string }[];
  featured?: boolean;
  trending?: boolean;
};

export const categories = [
  "Soups",
  "Salads",
  "Breakfast",
  "Desserts",
  "Meat",
  "Crockpot",
  "30-Minute Meals",
  "Smoothies",
  "Snacks",
  "Bread",
];

export const recipes: Recipe[] = [
  {
    id: "1",
    title: "Roasted Pumpkin Soup with Sage",
    slug: "roasted-pumpkin-soup",
    category: "Soups",
    image: soupImg,
    prepTime: "15 min",
    cookTime: "45 min",
    servings: 4,
    difficulty: "Easy",
    calories: 280,
    description: "A velvety, warming soup perfect for chilly evenings. Roasted pumpkin brings out a deep sweetness balanced by earthy sage.",
    ingredients: [
      "1 large pumpkin, peeled and cubed",
      "1 onion, chopped",
      "2 cloves garlic, minced",
      "4 cups vegetable broth",
      "1/2 cup heavy cream",
      "Fresh sage leaves",
      "Salt and pepper to taste",
      "Pumpkin seeds for garnish"
    ],
    instructions: [
      { step: 1, text: "Preheat oven to 400°F (200°C). Toss pumpkin cubes with olive oil, salt, and pepper." },
      { step: 2, text: "Roast for 30-40 minutes until tender and caramelized." },
      { step: 3, text: "Sauté onion and garlic in a large pot until soft." },
      { step: 4, text: "Add roasted pumpkin and broth. Simmer for 10 minutes." },
      { step: 5, text: "Blend until smooth using an immersion blender." },
      { step: 6, text: "Stir in cream and season. Serve garnished with fried sage and seeds." }
    ],
    nutrition: [
      { label: "Calories", value: "280" },
      { label: "Fat", value: "14g" },
      { label: "Carbs", value: "32g" },
      { label: "Protein", value: "5g" }
    ],
    featured: true,
  },
  {
    id: "2",
    title: "Avocado & Citrus Superfood Salad",
    slug: "avocado-citrus-salad",
    category: "Salads",
    image: saladImg,
    prepTime: "10 min",
    cookTime: "0 min",
    servings: 2,
    difficulty: "Easy",
    calories: 320,
    description: "Packed with healthy fats and bright flavors. This salad combines creamy avocado with zesty grapefruit and crunchy greens.",
    ingredients: [
      "2 cups mixed greens",
      "1 ripe avocado, sliced",
      "1 grapefruit, segmented",
      "1/4 cup pomegranate seeds",
      "2 tbsp toasted pine nuts",
      "Lemon vinaigrette"
    ],
    instructions: [
      { step: 1, text: "Wash and dry the mixed greens." },
      { step: 2, text: "Slice the avocado and segment the grapefruit." },
      { step: 3, text: "Arrange greens on a plate, top with avocado and grapefruit." },
      { step: 4, text: "Sprinkle with pomegranate seeds and pine nuts." },
      { step: 5, text: "Drizzle with vinaigrette just before serving." }
    ],
    nutrition: [
      { label: "Calories", value: "320" },
      { label: "Fat", value: "22g" },
      { label: "Carbs", value: "18g" },
      { label: "Protein", value: "8g" }
    ],
    trending: true,
  },
  {
    id: "3",
    title: "Pan-Seared Salmon with Asparagus",
    slug: "pan-seared-salmon",
    category: "Meat",
    image: salmonImg,
    prepTime: "5 min",
    cookTime: "15 min",
    servings: 2,
    difficulty: "Medium",
    calories: 450,
    description: "Crispy skin salmon with tender asparagus. A restaurant-quality dinner you can make in under 20 minutes.",
    ingredients: [
      "2 salmon fillets",
      "1 bunch asparagus, trimmed",
      "2 tbsp butter",
      "1 lemon",
      "Fresh dill",
      "Salt and pepper"
    ],
    instructions: [
      { step: 1, text: "Pat salmon dry and season generously with salt and pepper." },
      { step: 2, text: "Heat oil in a skillet over medium-high heat." },
      { step: 3, text: "Place salmon skin-side down. Press firmly. Cook for 5 minutes." },
      { step: 4, text: "Flip and cook for another 2-3 minutes. Add butter and baste." },
      { step: 5, text: "Sauté asparagus in the same pan for 5 minutes." },
      { step: 6, text: "Serve with lemon wedges and fresh dill." }
    ],
    nutrition: [
      { label: "Calories", value: "450" },
      { label: "Fat", value: "28g" },
      { label: "Carbs", value: "5g" },
      { label: "Protein", value: "42g" }
    ],
    featured: true,
  },
  {
    id: "4",
    title: "Molten Chocolate Lava Cake",
    slug: "chocolate-lava-cake",
    category: "Desserts",
    image: dessertImg,
    prepTime: "15 min",
    cookTime: "12 min",
    servings: 4,
    difficulty: "Hard",
    calories: 550,
    description: "Decadent, rich chocolate cake with a gooey molten center. The ultimate indulgence for chocolate lovers.",
    ingredients: [
      "1 stick unsalted butter",
      "6oz bittersweet chocolate",
      "2 eggs + 2 egg yolks",
      "1/4 cup sugar",
      "2 tbsp flour",
      "Pinch of salt",
      "Berries for garnish"
    ],
    instructions: [
      { step: 1, text: "Preheat oven to 450°F (230°C). Butter and flour ramekins." },
      { step: 2, text: "Melt butter and chocolate together." },
      { step: 3, text: "Whisk eggs and sugar until pale and thick." },
      { step: 4, text: "Fold in chocolate mixture and flour." },
      { step: 5, text: "Pour into ramekins and bake for 12 minutes." },
      { step: 6, text: "Invert onto plates and serve immediately with berries." }
    ],
    nutrition: [
      { label: "Calories", value: "550" },
      { label: "Fat", value: "35g" },
      { label: "Carbs", value: "48g" },
      { label: "Protein", value: "8g" }
    ],
    trending: true,
  },
  // Duplicate for variety in grid
  {
    id: "5",
    title: "Classic Chicken Noodle Soup",
    slug: "chicken-noodle-soup",
    category: "Soups",
    image: soupImg,
    prepTime: "20 min",
    cookTime: "40 min",
    servings: 6,
    difficulty: "Easy",
    calories: 220,
    description: "Comfort in a bowl. Homemade chicken soup with fresh vegetables and egg noodles.",
    ingredients: ["Chicken breast", "Carrots", "Celery", "Onion", "Egg noodles", "Broth"],
    instructions: [{step: 1, text: "Sauté veggies."}, {step: 2, text: "Add broth and chicken."}, {step: 3, text: "Simmer."}],
    nutrition: [{label: "Calories", value: "220"}],
  },
  {
    id: "6",
    title: "Berry Breakfast Smoothie Bowl",
    slug: "berry-smoothie-bowl",
    category: "Smoothies",
    image: dessertImg,
    prepTime: "5 min",
    cookTime: "0 min",
    servings: 1,
    difficulty: "Easy",
    calories: 290,
    description: "Start your day with antioxidants. A thick, spoonable smoothie topped with fresh fruit and granola.",
    ingredients: ["Frozen berries", "Banana", "Almond milk", "Granola", "Chia seeds"],
    instructions: [{step: 1, text: "Blend fruits and milk."}, {step: 2, text: "Pour into bowl."}, {step: 3, text: "Top with granola."}],
    nutrition: [{label: "Calories", value: "290"}],
  },
  {
    id: "7",
    title: "Slow Cooker Beef Stew",
    slug: "slow-cooker-beef-stew",
    category: "Crockpot",
    image: soupImg,
    prepTime: "20 min",
    cookTime: "8 hrs",
    servings: 6,
    difficulty: "Easy",
    calories: 410,
    description: "Tender chunks of beef simmered slowly with root vegetables in a rich gravy.",
    ingredients: ["Beef chuck", "Potatoes", "Carrots", "Onion", "Beef broth", "Red wine"],
    instructions: [{step: 1, text: "Sear beef."}, {step: 2, text: "Add all ingredients to crockpot."}, {step: 3, text: "Cook on low for 8 hours."}],
    nutrition: [{label: "Calories", value: "410"}],
  },
  {
    id: "8",
    title: "30-Minute Shrimp Scampi",
    slug: "shrimp-scampi",
    category: "30-Minute Meals",
    image: salmonImg,
    prepTime: "10 min",
    cookTime: "10 min",
    servings: 4,
    difficulty: "Easy",
    calories: 380,
    description: "Garlicky, lemony shrimp pasta that feels fancy but cooks in minutes.",
    ingredients: ["Shrimp", "Linguine", "Garlic", "Lemon", "Butter", "Parsley"],
    instructions: [{step: 1, text: "Boil pasta."}, {step: 2, text: "Sauté shrimp with garlic."}, {step: 3, text: "Toss with pasta and lemon."}],
    nutrition: [{label: "Calories", value: "380"}],
  }
];

export const mealPlan = [
  { day: "Sunday", recipe: recipes[6] },
  { day: "Monday", recipe: recipes[1] },
  { day: "Tuesday", recipe: recipes[7] },
  { day: "Wednesday", recipe: recipes[0] },
  { day: "Thursday", recipe: recipes[2] },
  { day: "Friday", recipe: recipes[3] },
  { day: "Saturday", recipe: recipes[5] },
];
