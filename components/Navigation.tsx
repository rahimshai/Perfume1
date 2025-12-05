"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { Menu, X, ShoppingBag, User, Heart, LogOut, Shield } from 'lucide-react';
import { AppDispatch, RootState } from '@/lib/store';
import { logout } from '@/lib/features/authSlice';
import { toggleCart } from '@/lib/features/cartSlice';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Navigation = () => {
  const dispatch = useDispatch<AppDispatch>();
  
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const { itemCount } = useSelector((state: RootState) => state.cart);
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  console.log("Navigation component rendered", { isAuthenticated, user: user?.name });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Categories', href: '#categories' },
    { name: 'Products', href: '#products' },
    { name: 'Gifts', href: '#gifts' },
    { name: 'About', href: '#about' },
  ];

  const handleNavClick = (href: string) => {
    console.log("Navigation clicked:", href);
    setIsMenuOpen(false);
    
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    }
  };

  const handleLogout = () => {
    console.log("User logging out");
    dispatch(logout());
    setIsUserMenuOpen(false);
  };

  const handleCartClick = () => {
    console.log("Cart clicked");
    dispatch(toggleCart());
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass-morphism' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex-shrink-0"
          >
            <h1 className="font-playfair text-2xl lg:text-3xl font-bold text-champagne">
              Attar Essence
            </h1>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <motion.button
                key={item.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                onClick={() => handleNavClick(item.href)}
                className="text-pearl hover:text-champagne transition-colors duration-300 relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-champagne transition-all duration-300 group-hover:w-full"></span>
              </motion.button>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                {/* Wishlist */}
                <Button variant="ghost" size="icon" className="text-pearl hover:text-champagne relative">
                  <Heart className="h-5 w-5" />
                  {user?.wishlist && user.wishlist.length > 0 && (
                    <Badge className="absolute -top-2 -right-2 bg-burgundy text-pearl text-xs min-w-[20px] h-5 flex items-center justify-center">
                      {user.wishlist.length}
                    </Badge>
                  )}
                </Button>

                {/* User Menu */}
                <div className="relative">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-pearl hover:text-champagne"
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  >
                    <img 
                      src={user?.avatar} 
                      alt={user?.name} 
                      className="h-8 w-8 rounded-full object-cover"
                    />
                  </Button>

                  <AnimatePresence>
                    {isUserMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute right-0 mt-2 w-48 glass-morphism rounded-lg shadow-lg z-50"
                      >
                        <div className="p-3 border-b border-champagne/20">
                          <p className="text-pearl font-semibold">{user?.name}</p>
                          <p className="text-pearl/60 text-sm">{user?.email}</p>
                        </div>
                        <div className="p-2">
                          {user?.role === 'admin' && (
                            <button
                              onClick={() => setIsUserMenuOpen(false)}
                              className="flex items-center gap-2 px-3 py-2 text-pearl hover:text-champagne hover:bg-champagne/10 rounded-md transition-colors duration-300"
                            >
                              <Shield className="h-4 w-4" />
                              Admin Dashboard
                            </button>
                          )}
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-2 px-3 py-2 text-pearl hover:text-champagne hover:bg-champagne/10 rounded-md transition-colors duration-300"
                          >
                            <LogOut className="h-4 w-4" />
                            Sign Out
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <Button variant="ghost" size="icon" className="text-pearl hover:text-champagne">
                <User className="h-5 w-5" />
              </Button>
            )}

            {/* Shopping Cart */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-pearl hover:text-champagne relative"
              onClick={handleCartClick}
            >
              <ShoppingBag className="h-5 w-5" />
              {itemCount > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-champagne text-midnight text-xs min-w-[20px] h-5 flex items-center justify-center">
                  {itemCount}
                </Badge>
              )}
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-pearl hover:text-champagne"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass-morphism border-t border-champagne/20"
          >
            <div className="container mx-auto px-4 py-4">
              <div className="flex flex-col space-y-4">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    onClick={() => handleNavClick(item.href)}
                    className="text-pearl hover:text-champagne transition-colors duration-300 text-left py-2"
                  >
                    {item.name}
                  </motion.button>
                ))}
                
                <div className="flex items-center space-x-4 pt-4 border-t border-champagne/20">
                  {isAuthenticated ? (
                    <>
                      <Button variant="ghost" size="icon" className="text-pearl hover:text-champagne relative">
                        <Heart className="h-5 w-5" />
                        {user?.wishlist && user.wishlist.length > 0 && (
                          <Badge className="absolute -top-1 -right-1 bg-burgundy text-pearl text-xs">
                            {user.wishlist.length}
                          </Badge>
                        )}
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-pearl hover:text-champagne"
                        onClick={handleLogout}
                      >
                        <LogOut className="h-5 w-5" />
                      </Button>
                    </>
                  ) : (
                    <Button variant="ghost" size="icon" className="text-pearl hover:text-champagne">
                      <User className="h-5 w-5" />
                    </Button>
                  )}
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-pearl hover:text-champagne relative"
                    onClick={handleCartClick}
                  >
                    <ShoppingBag className="h-5 w-5" />
                    {itemCount > 0 && (
                      <Badge className="absolute -top-1 -right-1 bg-champagne text-midnight text-xs">
                        {itemCount}
                      </Badge>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navigation;