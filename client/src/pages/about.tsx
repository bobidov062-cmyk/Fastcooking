import { Layout } from "@/components/layout";
import kitchenImg from "@/assets/about-kitchen.jpg";
import { motion } from "framer-motion";

export default function About() {
  return (
    <Layout>
      <div className="relative h-[50vh] w-full overflow-hidden">
        <img 
          src={kitchenImg} 
          alt="Our Test Kitchen" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white text-center">Our Story</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto space-y-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="prose prose-lg mx-auto"
          >
            <h2 className="font-serif text-4xl font-bold text-center mb-8">Cooking Made Beautiful</h2>
            <p className="text-xl leading-relaxed text-muted-foreground text-center">
              FastCookin was born from a simple belief: home cooking shouldn't just be about sustenance—it should be an experience of joy, creativity, and connection.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-serif font-bold">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                We strive to empower home cooks with reliable, chef-tested recipes that work every single time. Whether you're a beginner looking to master the basics or a seasoned foodie seeking new inspiration, our platform is designed to be your trusted companion in the kitchen.
              </p>
            </div>
            <div className="bg-primary/5 p-8 rounded-2xl">
              <h3 className="text-2xl font-serif font-bold mb-4">Why FastCookin?</h3>
              <ul className="space-y-4">
                {[
                  "Meticulously tested recipes",
                  "Seasonal ingredient focus",
                  "Step-by-step visual guides",
                  "Nutritional transparency",
                  "Curated weekly meal plans"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
