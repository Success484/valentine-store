import React from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/ui/ProductCard";
import { products } from "@/data/products";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

const categoryMap: Record<string, string[]> = {
  flowers: ["Flowers"],
  chocolates: ["Chocolates"],
  gifts: ["Gifts", "Cards", "Teddy Bears"],
};

const Category = () => {
  const { slug } = useParams<{ slug: string }>();
  const categoryLabel = slug ? slug.charAt(0).toUpperCase() + slug.slice(1) : "";
  const matchCategories = slug ? categoryMap[slug] || [categoryLabel] : [];

  const filtered = products.filter((p) =>
    matchCategories.some((c) => c.toLowerCase() === p.category.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 pt-28 pb-20">
        <div className="container px-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl font-bold mb-2 text-foreground"
          >
            {categoryLabel}
          </motion.h1>
          <p className="text-muted-foreground mb-10">
            {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
          </p>

          {filtered.length === 0 ? (
            <p className="text-center text-muted-foreground py-20">
              No products in this category yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Category;
