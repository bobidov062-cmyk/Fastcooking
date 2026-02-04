import heroImg from "@/assets/hero-main.png";
import { motion } from "framer-motion";
import { Link } from "wouter";

export function Hero() {
  return (
    <section className="relative h-[90vh] w-full overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImg} 
          alt="Table spread with delicious food" 
          className="w-full h-full object-cover brightness-[0.85]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
      </div>
      
      <div className="container relative z-10 text-center text-white px-4 max-w-5xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="inline-block py-1.5 px-4 border border-white/40 rounded-full text-xs md:text-sm font-medium tracking-[0.2em] uppercase mb-8 backdrop-blur-md bg-white/5">
            Elevated Home Cooking
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold tracking-tight leading-[0.9] mb-8 drop-shadow-lg">
            Taste the <br/> <span className="italic font-light text-accent">Difference</span>
          </h1>
          <p className="text-lg md:text-2xl text-white/90 font-light max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            A premium collection of chef-tested recipes for the modern home cook.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-5 justify-center pt-8"
        >
          <Link href="/recipes">
            <a className="px-10 py-4 bg-primary text-white text-lg rounded-full font-medium hover:bg-primary-foreground hover:text-primary transition-all duration-300 hover:scale-105 shadow-xl">
              Browse Recipes
            </a>
          </Link>
          <Link href="/meal-plans">
            <a className="px-10 py-4 bg-white/10 backdrop-blur-md text-white text-lg border border-white/40 rounded-full font-medium hover:bg-white hover:text-foreground transition-all duration-300">
              Weekly Plans
            </a>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
