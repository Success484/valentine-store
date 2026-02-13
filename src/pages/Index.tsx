import React from "react";
import { ArrowRight, Star, Heart, Truck, ShieldCheck, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingHearts from "@/components/ui/FloatingHearts";
import ProductCard from "@/components/ui/ProductCard";
import { products } from "@/data/products";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-valentine.jpg";

const Index = () => {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <FloatingHearts />
      
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage}
            alt="Valentine's Day Roses" 
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-background/90" />
        </div>
        
        <div className="container relative z-10 px-4 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-sm font-medium mb-6 animate-pulse">
              Limited Valentine's Collection
            </span>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-shadow leading-tight">
              Make This Valentine <br />
              <span className="text-rose-300 italic">Unforgettable</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
              Discover our curated collection of luxury gifts, from eternal roses to handcrafted chocolates. Express your love with elegance.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-white px-8 h-14 text-lg w-full sm:w-auto shadow-lg hover:shadow-primary/50 transition-all duration-300">
                Shop Collection
              </Button>
              <Button size="lg" variant="outline" className="rounded-full bg-white/10 backdrop-blur-md border-white/50 text-white hover:bg-white hover:text-primary px-8 h-14 text-lg w-full sm:w-auto">
                View Gift Guide
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white relative z-10">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold mb-4 text-foreground">Shop by Category</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-4" />
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Find the perfect expression of your love from our carefully selected categories.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "Flowers", slug: "flowers", image: "https://images.unsplash.com/photo-1595356247333-899175317769?auto=format&fit=crop&q=80&w=400", count: "24 Items" },
              { name: "Chocolates", slug: "chocolates", image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&q=80&w=400", count: "18 Items" },
              { name: "Jewelry", slug: "gifts", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=400", count: "12 Items" },
              { name: "Gift Sets", slug: "gifts", image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=400", count: "30 Items" },
            ].map((category, idx) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative h-64 md:h-80 rounded-2xl overflow-hidden cursor-pointer shadow-md"
              >
                <Link to={`/category/${category.slug}`} className="absolute inset-0 z-10" />
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-white font-serif text-2xl font-bold mb-1">{category.name}</h3>
                  <p className="text-white/80 text-sm group-hover:text-rose-300 transition-colors flex items-center gap-2">
                    {category.count} <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0" />
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-rose-50/50">
        <div className="container px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-serif text-4xl font-bold mb-4 text-foreground">Featured Gifts</h2>
              <div className="w-24 h-1 bg-primary rounded-full" />
            </div>
            <Link to="/products" className="hidden md:flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-colors">
              View All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Button variant="outline" className="w-full rounded-full border-primary text-primary hover:bg-primary hover:text-white">
              View All Products
            </Button>
          </div>
        </div>
      </section>

      {/* Features Banner */}
      <section className="py-16 bg-white border-y border-rose-100">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-rose-50/30">
              <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center mb-4 text-primary">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg mb-2">Free Express Delivery</h3>
              <p className="text-muted-foreground text-sm">On all Valentine's orders over $150. Guaranteed delivery by Feb 14th.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-rose-50/30">
              <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center mb-4 text-primary">
                <Gift className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg mb-2">Luxury Gift Wrapping</h3>
              <p className="text-muted-foreground text-sm">Every order comes in our signature premium packaging with a personalized card.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-rose-50/30">
              <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center mb-4 text-primary">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg mb-2">Love It Guarantee</h3>
              <p className="text-muted-foreground text-sm">If your loved one isn't absolutely thrilled, we'll make it right.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/95 z-0">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        </div>
        <div className="container relative z-10 px-4 text-center">
          <Heart className="w-12 h-12 text-white/80 mx-auto mb-6 animate-pulse" />
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6 text-white">Join the Love Club</h2>
          <p className="text-white/80 max-w-xl mx-auto mb-10 text-lg">
            Sign up for early access to our Valentine's Day collection and receive a 10% discount on your first luxury order.
          </p>
          <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-4">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 px-6 py-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:bg-white/20 transition-all"
            />
            <Button size="lg" className="rounded-full bg-white text-primary hover:bg-rose-100 px-8">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
