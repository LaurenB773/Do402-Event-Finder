import React from "react";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-secondary text-primary mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Logo size="md" className="text-primary mb-4" />
            <p className="text-primary/80 text-sm">
              Discover the best events happening in Phoenix, Mesa, Chandler, Scottsdale, and the entire Valley of the Sun.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-primary/80">
              <li>
                <a href="/events" className="hover:text-accent transition-colors">
                  All Events
                </a>
              </li>
              <li>
                <a href="/events?category=Music" className="hover:text-accent transition-colors">
                  Music Events
                </a>
              </li>
              <li>
                <a href="/events?category=Food & Drink" className="hover:text-accent transition-colors">
                  Food & Drink
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">About</h3>
            <ul className="space-y-2 text-sm text-primary/80">
              <li>
                <a href="/about" className="hover:text-accent transition-colors">
                  About Do402
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-accent transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-secondary-light mt-8 pt-8 text-center text-sm text-primary/60">
          <p>&copy; {new Date().getFullYear()} Do402. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
