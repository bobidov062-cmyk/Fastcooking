import { Link, useLocation } from "wouter";
import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { Search, Menu, X, Instagram, Facebook, Twitter } from "lucide-react";
import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/recipes", label: "Recipes" },
    { href: "/meal-plans", label: "Meal Plans" },
    { href: "/about", label: "About" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-2" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-2 group">
            <img src={logo} alt="FastCookin" className="h-10 w-auto transition-transform group-hover:scale-105" />
            <span className={`text-2xl font-serif font-bold tracking-tight text-primary hidden md:block ${isScrolled ? "opacity-100" : "opacity-100 md:text-primary"}`}>
              FastCookin
            </span>
          </a>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <a
                className={`text-sm font-medium tracking-wide hover:text-primary transition-colors ${
                  location === link.href ? "text-primary font-semibold" : "text-foreground/80"
                }`}
              >
                {link.label}
              </a>
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" size="icon" className="hover:bg-primary/10 hover:text-primary">
            <Search className="h-5 w-5" />
          </Button>
          <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-6 font-medium">
            Subscribe
          </Button>
        </div>

        {/* Mobile Nav */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <nav className="flex flex-col gap-6 mt-10">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <a className="text-2xl font-serif font-medium hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </Link>
              ))}
              <div className="h-px bg-border my-2" />
              <Button className="w-full bg-primary text-white rounded-full">Subscribe</Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-serif font-bold">FastCookin</span>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed max-w-xs">
              Elevating home cooking with premium recipes, curated meal plans, and culinary inspiration for the modern kitchen.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Explore</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><Link href="/recipes"><a className="hover:text-white transition-colors">All Recipes</a></Link></li>
              <li><Link href="/meal-plans"><a className="hover:text-white transition-colors">Meal Plans</a></Link></li>
              <li><Link href="/about"><a className="hover:text-white transition-colors">About Us</a></Link></li>
              <li><Link href="/"><a className="hover:text-white transition-colors">Newsletter</a></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Categories</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><Link href="/recipes?category=Soups"><a className="hover:text-white transition-colors">Soups</a></Link></li>
              <li><Link href="/recipes?category=Salads"><a className="hover:text-white transition-colors">Salads</a></Link></li>
              <li><Link href="/recipes?category=Desserts"><a className="hover:text-white transition-colors">Desserts</a></Link></li>
              <li><Link href="/recipes?category=30-Minute"><a className="hover:text-white transition-colors">30-Minute Meals</a></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Connect</h4>
            <div className="flex gap-4 mb-6">
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors"><Twitter className="h-5 w-5" /></a>
            </div>
            <p className="text-sm text-primary-foreground/60">
              © 2026 FastCookin. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 pt-20">
        {children}
      </main>
      <Footer />
    </div>
  );
}
