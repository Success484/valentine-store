import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { CheckCircle, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import confetti from "canvas-confetti";

const Success = () => {
  useEffect(() => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
    };

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#e11d48', '#fda4af', '#cca300']
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#e11d48', '#fda4af', '#cca300']
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 pt-24 pb-16 flex items-center justify-center">
        <div className="container px-4 text-center max-w-2xl">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 text-green-600 animate-scale-in">
            <CheckCircle className="w-12 h-12" />
          </div>
          
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Thank You for Your Order!
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8">
            Your order has been placed successfully. A confirmation email with the details is on its way to you.
          </p>

          <div className="bg-rose-50 p-8 rounded-2xl mb-10 inline-block w-full">
            <Heart className="w-8 h-8 text-primary mx-auto mb-4" />
            <h3 className="font-serif font-bold text-xl mb-2">Order #VAL-2024-883</h3>
            <p className="text-muted-foreground text-sm">
              Expected Delivery: Feb 14, 2024
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/">
              <Button size="lg" className="w-full sm:w-auto rounded-full bg-primary hover:bg-primary/90 h-12 px-8">
                Continue Shopping
              </Button>
            </Link>
            <Link to="/orders">
              <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full border-primary text-primary h-12 px-8 hover:bg-rose-50">
                Track Order <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Success;
