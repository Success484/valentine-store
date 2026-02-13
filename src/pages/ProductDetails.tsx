import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Star, Minus, Plus, ShoppingBag, Heart, ArrowLeft, Share2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/ui/ProductCard";
import { useCart } from "@/contexts/CartContext";
import { products, Product } from "@/data/products";
import { formatCurrency } from "@/lib/utils";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/use-toast";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);
  
  const product = products.find((p) => p.id === Number(id));
  const relatedProducts = products.filter((p) => p.category === product?.category && p.id !== product?.id).slice(0, 4);

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
        <Button onClick={() => navigate("/")}>Go Home</Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    for(let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    toast({
      title: "Added to Cart",
      description: `${quantity} x ${product.name} added to your cart.`,
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate("/cart");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 pt-24 pb-16">
        <div className="container px-4">
          <Button 
            variant="ghost" 
            className="mb-8 pl-0 hover:pl-2 transition-all"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Shopping
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
            {/* Image Gallery */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-rose-50 border border-rose-100 shadow-sm relative group">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <Button 
                  size="icon" 
                  variant="secondary" 
                  className="absolute top-4 right-4 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white shadow-md z-10"
                >
                  <Heart className="w-5 h-5 text-primary" />
                </Button>
              </div>
            </motion.div>

            {/* Product Info */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col"
            >
              <div className="mb-2">
                <span className="text-sm font-medium text-primary uppercase tracking-wider bg-rose-50 px-3 py-1 rounded-full">
                  {product.category}
                </span>
              </div>
              
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-5 h-5 ${i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-gray-300"}`} 
                    />
                  ))}
                </div>
                <span className="text-muted-foreground font-medium">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              <div className="text-3xl font-bold text-primary mb-8">
                {formatCurrency(product.price)}
              </div>

              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                {product.description}
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex items-center gap-4">
                  <span className="font-medium text-foreground min-w-[80px]">Quantity</span>
                  <div className="flex items-center border border-border rounded-full p-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 rounded-full"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 rounded-full"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button 
                  size="lg" 
                  className="flex-1 rounded-full bg-primary hover:bg-primary/90 h-14 text-lg shadow-lg hover:shadow-primary/30 transition-all"
                  onClick={handleAddToCart}
                >
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="flex-1 rounded-full border-primary text-primary hover:bg-rose-50 h-14 text-lg"
                  onClick={handleBuyNow}
                >
                  Buy Now
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-rose-100">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center text-primary">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Secure Checkout</p>
                    <p>SSL Encrypted</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center text-primary">
                    <Share2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Share Love</p>
                    <p>Gift options available</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="mb-20">
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="w-full justify-start border-b border-rose-100 bg-transparent p-0 mb-8 rounded-none">
                <TabsTrigger 
                  value="description"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary px-8 py-4 text-base"
                >
                  Description
                </TabsTrigger>
                <TabsTrigger 
                  value="details"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary px-8 py-4 text-base"
                >
                  Details & Care
                </TabsTrigger>
                <TabsTrigger 
                  value="shipping"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary px-8 py-4 text-base"
                >
                  Shipping & Returns
                </TabsTrigger>
              </TabsList>
              <TabsContent value="description" className="text-muted-foreground leading-relaxed max-w-4xl">
                <p className="mb-4">
                  Experience the ultimate expression of romance with our premium collection. Each item is carefully curated and inspected to ensure the highest quality. Whether you're celebrating an anniversary, Valentine's Day, or simply want to show someone how much they mean to you, this gift speaks the language of love fluently.
                </p>
                <p>
                  Presented in our signature luxury packaging, the unboxing experience is just as memorable as the gift itself. We believe that every detail matters when it comes to matters of the heart.
                </p>
              </TabsContent>
              <TabsContent value="details" className="text-muted-foreground leading-relaxed">
                <ul className="list-disc pl-5 space-y-2">
                  <li>Premium quality materials</li>
                  <li>Hand-finished details</li>
                  <li>Includes certificate of authenticity</li>
                  <li>Care instructions included</li>
                  <li>Gift box dimensions: 12" x 12" x 6"</li>
                </ul>
              </TabsContent>
              <TabsContent value="shipping" className="text-muted-foreground leading-relaxed">
                <p className="mb-4">
                  We offer free express shipping on all Valentine's orders over $150. All orders are processed within 24 hours.
                </p>
                <p>
                  <strong>Delivery Estimates:</strong><br />
                  Standard Shipping: 3-5 business days<br />
                  Express Shipping: 1-2 business days
                </p>
              </TabsContent>
            </Tabs>
          </div>

          {relatedProducts.length > 0 && (
            <div className="border-t border-rose-100 pt-16">
              <h2 className="font-serif text-3xl font-bold mb-8 text-center">You May Also Love</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetails;
