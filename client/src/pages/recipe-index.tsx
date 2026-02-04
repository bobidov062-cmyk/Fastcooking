import { Layout } from "@/components/layout";
import { RecipeCard } from "@/components/recipe-card";
import { recipes, categories } from "@/lib/data";
import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function RecipeIndex() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRecipes = recipes.filter(recipe => {
    const matchesCategory = selectedCategory ? recipe.category === selectedCategory : true;
    const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          recipe.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <Layout>
      <div className="bg-primary/5 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Our Recipes</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8 text-lg">
            Explore our collection of meticulously tested recipes, categorized for your convenience.
          </p>
          
          <div className="max-w-xl mx-auto relative">
            <Input 
              type="text" 
              placeholder="Search recipes..." 
              className="pl-12 pr-4 py-6 rounded-full bg-white border-border shadow-sm text-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          <Button 
            variant={selectedCategory === null ? "default" : "outline"}
            onClick={() => setSelectedCategory(null)}
            className="rounded-full"
          >
            All
          </Button>
          {categories.map(cat => (
            <Button
              key={cat}
              variant={selectedCategory === cat ? "default" : "outline"}
              onClick={() => setSelectedCategory(cat)}
              className="rounded-full"
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Results */}
        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredRecipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <h3 className="text-2xl font-serif text-muted-foreground">No recipes found matching your criteria.</h3>
            <Button variant="link" onClick={() => {setSelectedCategory(null); setSearchQuery("")}}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
}
