import { Link } from "wouter";
import { Clock, Users, Flame } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Recipe } from "@/lib/data";
import { motion } from "framer-motion";

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="group"
    >
      <Link href={`/recipe/${recipe.slug}`}>
        <a className="block space-y-4">
          <div className="relative overflow-hidden rounded-xl aspect-[4/5] shadow-sm">
            <img 
              src={recipe.image} 
              alt={recipe.title} 
              className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
            
            {recipe.featured && (
              <Badge className="absolute top-4 left-4 bg-primary text-white border-none px-3 py-1 font-medium tracking-wide">
                Featured
              </Badge>
            )}
            
            <Badge variant="secondary" className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-primary font-medium">
              {recipe.category}
            </Badge>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-xl font-serif font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
              {recipe.title}
            </h3>
            
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                <span>{recipe.prepTime}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Flame className="h-4 w-4" />
                <span>{recipe.calories} kcal</span>
              </div>
            </div>
          </div>
        </a>
      </Link>
    </motion.div>
  );
}
