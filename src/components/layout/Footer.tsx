import React from "react";
import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-white to-rose-50 border-t border-rose-100 pt-16 pb-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Heart className="w-6 h-6 text-primary fill-primary" />
              <span className="text-xl font-serif font-bold text-foreground">
                Valentine
              </span>
            </div>
            <p className="text-muted-foreground text-sm">
              Curating the most romantic gifts for your special someone. Make every moment unforgettable with our premium selection.
            </p>
          </div>
          
          <div>
            <h3 className="font-serif font-bold text-lg mb-4">Shop</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Flowers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Chocolates</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Jewelry</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Gift Sets</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-serif font-bold text-lg mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Shipping</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Returns</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-serif font-bold text-lg mb-4">Newsletter</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Subscribe for exclusive offers and romantic ideas.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="flex-1 px-4 py-2 rounded-lg border border-rose-200 focus:outline-none focus:border-primary text-sm"
              />
              <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium">
                Join
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-rose-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© 2024 Valentine Luxury Gifts. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Made with</span>
            <Heart className="w-3 h-3 text-primary fill-primary" />
            <span>for love.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
