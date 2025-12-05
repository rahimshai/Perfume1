"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin,
  ArrowUp,
  Heart
} from 'lucide-react';

const Footer = () => {
  console.log("Footer component rendered");

  const scrollToTop = () => {
    console.log("Scrolling to top");
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const footerLinks = {
    shop: [
      { name: 'Men\'s Fragrances', href: '#' },
      { name: 'Women\'s Fragrances', href: '#' },
      { name: 'Unisex Collection', href: '#' },
      { name: 'Gift Sets', href: '#' },
      { name: 'Premium Attars', href: '#' },
      { name: 'New Arrivals', href: '#' },
    ],
    support: [
      { name: 'Contact Us', href: '#' },
      { name: 'Shipping Info', href: '#' },
      { name: 'Returns & Exchanges', href: '#' },
      { name: 'Size Guide', href: '#' },
      { name: 'Care Instructions', href: '#' },
      { name: 'FAQ', href: '#' },
    ],
    company: [
      { name: 'About Us', href: '#about' },
      { name: 'Our Story', href: '#' },
      { name: 'Sustainability', href: '#' },
      { name: 'Press', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Wholesale', href: '#' },
    ],
  };

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#', color: 'hover:text-blue-400' },
    { name: 'Instagram', icon: Instagram, href: '#', color: 'hover:text-pink-400' },
    { name: 'Twitter', icon: Twitter, href: '#', color: 'hover:text-sky-400' },
    { name: 'YouTube', icon: Youtube, href: '#', color: 'hover:text-red-400' },
  ];

  return (
    <footer className="bg-smoke border-t border-champagne/20">
      {/* Newsletter Section */}
      <div className="border-b border-champagne/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <h3 className="font-playfair text-2xl lg:text-3xl font-bold text-pearl mb-4">
              Stay Connected
            </h3>
            <p className="text-pearl/70 mb-8">
              Subscribe to receive exclusive offers, new arrivals, and fragrance tips 
              from our master perfumers.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-midnight/50 border-champagne/30 text-pearl placeholder:text-pearl/50 focus:border-champagne"
              />
              <Button className="luxury-button px-6 py-2 font-semibold whitespace-nowrap">
                Subscribe
              </Button>
            </div>
            
            <p className="text-pearl/50 text-sm mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <h2 className="font-playfair text-2xl font-bold text-champagne mb-4">
              Attar Essence
            </h2>
            <p className="text-pearl/70 mb-6 leading-relaxed">
              Crafting luxury fragrances that capture the essence of elegance, 
              tradition, and modern sophistication. Each bottle tells a unique 
              story of olfactory artistry.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-pearl/70">
                <MapPin className="w-4 h-4 text-champagne" />
                <span className="text-sm">123 Fragrance Street, Perfume District, NY 10001</span>
              </div>
              <div className="flex items-center gap-3 text-pearl/70">
                <Phone className="w-4 h-4 text-champagne" />
                <span className="text-sm">+1 (555) 123-SCENT</span>
              </div>
              <div className="flex items-center gap-3 text-pearl/70">
                <Mail className="w-4 h-4 text-champagne" />
                <span className="text-sm">hello@attaressence.com</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className={`p-2 bg-midnight/50 rounded-full border border-champagne/30 text-pearl/70 transition-all duration-300 ${social.color}`}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Shop Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-pearl mb-4">Shop</h4>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-pearl/70 hover:text-champagne transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-pearl mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-pearl/70 hover:text-champagne transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-pearl mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-pearl/70 hover:text-champagne transition-colors duration-300 text-sm"
                    onClick={(e) => {
                      if (link.href.startsWith('#')) {
                        e.preventDefault();
                        const element = document.querySelector(link.href);
                        if (element) {
                          element.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start',
                          });
                        }
                      }
                    }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-champagne/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-pearl/60">
              <span>© 2024 Attar Essence. All rights reserved.</span>
              <div className="flex gap-4">
                <a href="#" className="hover:text-champagne transition-colors duration-300">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-champagne transition-colors duration-300">
                  Terms of Service
                </a>
                <a href="#" className="hover:text-champagne transition-colors duration-300">
                  Cookies
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm text-pearl/60 flex items-center gap-1">
                Made with <Heart className="w-4 h-4 text-burgundy fill-burgundy" /> by Attar Essence
              </span>
              
              {/* Back to Top Button */}
              <motion.button
                onClick={scrollToTop}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 bg-champagne/20 hover:bg-champagne hover:text-midnight rounded-full transition-all duration-300"
              >
                <ArrowUp className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;