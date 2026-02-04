import { Layout } from "@/components/layout";
import { Hero } from "@/components/hero";
import { Newsletter } from "@/components/newsletter";
import { RecipeCard } from "@/components/recipe-card";
import { recipes, categories } from "@/lib/data";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const featuredRecipes = recipes.filter(r => r.featured);
  const trendingRecipes = recipes.filter(r => r.trending);

  return (
    <Layout>
      <Hero />
      
      {/* Categories Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Browse by Category</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Find the perfect dish for any occasion, from quick weeknight meals to elegant dinner parties.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((cat, idx) => (
              <Link key={cat} href={`/recipes?category=${cat}`}>
                <motion.a 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="group cursor-pointer block"
                >
                  <div className="bg-white border border-border rounded-xl p-6 text-center hover:shadow-md hover:border-primary/30 transition-all duration-300 group-hover:-translate-y-1">
                    <h3 className="font-medium text-lg group-hover:text-primary transition-colors">{cat}</h3>
                  </div>
                </motion.a>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-primary font-medium tracking-wider uppercase text-sm">Chef's Selection</span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold mt-2">Featured Recipes</h2>
            </div>
            <Link href="/recipes">
              <a className="hidden md:flex items-center gap-2 text-primary font-medium hover:underline underline-offset-4">
                View All <ArrowRight className="h-4 w-4" />
              </a>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredRecipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-12 text-center">Trending This Week</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingRecipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
             {/* Fill with more recipes if needed */}
             {recipes.slice(4, 6).map(recipe => (
               <RecipeCard key={recipe.id} recipe={recipe} />
             ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </Layout>
  );
}
