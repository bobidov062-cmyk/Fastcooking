import { Layout } from "@/components/layout";
import { recipes } from "@/lib/data";
import { useRoute, useLocation } from "wouter";
import { Clock, Users, Flame, Printer, Share2, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Newsletter } from "@/components/newsletter";

export default function RecipeDetail() {
  const [match, params] = useRoute("/recipe/:slug");
  const [, setLocation] = useLocation();

  if (!match) return null;

  const recipe = recipes.find(r => r.slug === params.slug);

  if (!recipe) {
    setLocation("/404");
    return null;
  }

  return (
    <Layout>
      {/* Hero Image */}
      <div className="relative h-[60vh] w-full">
        <img 
          src={recipe.image} 
          alt={recipe.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white container mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <span className="bg-primary px-3 py-1 rounded text-xs font-bold uppercase tracking-wider mb-4 inline-block">
              {recipe.category}
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">{recipe.title}</h1>
            <div className="flex items-center gap-6 text-sm md:text-base font-medium">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                <span>Prep: {recipe.prepTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                <span>Cook: {recipe.cookTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                <span>Serves {recipe.servings}</span>
              </div>
              <div className="flex items-center gap-2">
                <Flame className="h-5 w-5" />
                <span>{recipe.calories} kcal</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Description & Tools */}
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-serif font-bold">About this Recipe</h2>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" title="Save Recipe"><Heart className="h-4 w-4" /></Button>
                  <Button variant="outline" size="icon" title="Print"><Printer className="h-4 w-4" /></Button>
                  <Button variant="outline" size="icon" title="Share"><Share2 className="h-4 w-4" /></Button>
                </div>
              </div>
              <p className="text-lg leading-relaxed text-muted-foreground">{recipe.description}</p>
            </div>

            <Separator />

            {/* Ingredients */}
            <div>
              <h2 className="text-3xl font-serif font-bold mb-6">Ingredients</h2>
              <div className="bg-muted/30 p-8 rounded-xl">
                <ul className="space-y-4">
                  {recipe.ingredients.map((ingredient, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Checkbox id={`ing-${idx}`} className="mt-1" />
                      <Label htmlFor={`ing-${idx}`} className="text-base font-normal cursor-pointer leading-relaxed">
                        {ingredient}
                      </Label>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Instructions */}
            <div>
              <h2 className="text-3xl font-serif font-bold mb-6">Instructions</h2>
              <div className="space-y-8">
                {recipe.instructions.map((inst, idx) => (
                  <div key={idx} className="flex gap-6 group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-serif font-bold text-xl group-hover:bg-primary group-hover:text-white transition-colors">
                      {inst.step}
                    </div>
                    <div className="pt-2">
                      <p className="text-lg leading-relaxed text-foreground/90">{inst.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            {/* Nutrition Card */}
            <div className="bg-white border border-border rounded-xl p-6 shadow-sm sticky top-24">
              <h3 className="font-serif font-bold text-xl mb-4">Nutrition Facts</h3>
              <div className="space-y-3">
                {recipe.nutrition.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Newsletter />
    </Layout>
  );
}
