import { Layout } from "@/components/layout";
import { mealPlan } from "@/lib/data";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Calendar, ChevronRight } from "lucide-react";

export default function MealPlans() {
  return (
    <Layout>
      <div className="bg-primary/5 py-20">
        <div className="container mx-auto px-4 text-center">
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Planned for You</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Weekly Meal Plan</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8 text-lg">
            Take the stress out of cooking with our chef-curated weekly menu. Balanced, seasonal, and delicious.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {mealPlan.map((dayPlan, idx) => (
              <motion.div 
                key={dayPlan.day}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <Link href={`/recipe/${dayPlan.recipe.slug}`}>
                  <a className="group block bg-white border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300">
                    <div className="flex flex-col md:flex-row">
                      <div className="bg-primary/5 p-6 md:w-48 flex flex-col justify-center items-center text-center border-b md:border-b-0 md:border-r border-border">
                        <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Day {idx + 1}</span>
                        <h3 className="text-2xl font-serif font-bold text-primary mt-1">{dayPlan.day}</h3>
                      </div>
                      
                      <div className="p-2 md:p-0 md:w-48 h-48 md:h-auto relative shrink-0">
                        <img 
                          src={dayPlan.recipe.image} 
                          alt={dayPlan.recipe.title} 
                          className="w-full h-full object-cover md:absolute inset-0"
                        />
                      </div>
                      
                      <div className="p-6 flex-1 flex flex-col justify-center">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded mb-2 inline-block">
                              {dayPlan.recipe.category}
                            </span>
                            <h4 className="text-xl md:text-2xl font-serif font-bold group-hover:text-primary transition-colors mb-2">
                              {dayPlan.recipe.title}
                            </h4>
                            <p className="text-muted-foreground line-clamp-2">
                              {dayPlan.recipe.description}
                            </p>
                          </div>
                          <ChevronRight className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors hidden sm:block" />
                        </div>
                        
                        <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                           <div className="flex items-center gap-1">
                             <Calendar className="h-4 w-4" />
                             <span>{dayPlan.recipe.cookTime} Total Time</span>
                           </div>
                           <div>•</div>
                           <div>{dayPlan.recipe.calories} Calories</div>
                        </div>
                      </div>
                    </div>
                  </a>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
