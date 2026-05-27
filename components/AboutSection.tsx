"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Leaf, Award, Users, Globe } from 'lucide-react';

const AboutSection = () => {
  console.log("AboutSection component rendered");

  const timelineEvents = [
    {
      year: '2018',
      title: 'The Beginning',
      description: 'Founded with a vision to bring authentic luxury fragrances to the world.',
      icon: <Leaf className="w-6 h-6" />,
      color: 'from-emerald-500 to-green-500',
    },
    {
      year: '2019',
      title: 'First Collection',
      description: 'Launched our signature attar collection inspired by traditional Middle Eastern perfumery.',
      icon: <Award className="w-6 h-6" />,
      color: 'from-amber-500 to-orange-500',
    },
    {
      year: '2021',
      title: 'Global Recognition',
      description: 'Received international awards for our sustainable and ethical sourcing practices.',
      icon: <Globe className="w-6 h-6" />,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      year: '2023',
      title: 'Community Growth',
      description: 'Reached over 100,000 satisfied customers worldwide, building a fragrance community.',
      icon: <Users className="w-6 h-6" />,
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const values = [
    {
      title: 'Authenticity',
      description: 'Every fragrance is crafted using traditional methods and genuine ingredients.',
      icon: '✨',
    },
    {
      title: 'Sustainability',
      description: 'We source ethically and support communities that grow our precious ingredients.',
      icon: '🌱',
    },
    {
      title: 'Excellence',
      description: 'Uncompromising quality in every bottle, from sourcing to final packaging.',
      icon: '🏆',
    },
    {
      title: 'Innovation',
      description: 'Blending traditional perfumery with modern techniques for unique experiences.',
      icon: '🔬',
    },
    {
      title: 'deco',
      description: 'Blending traditional perfumery with modern techniques for unique experiences.',
      icon: '🔬',
    },
  ];

  const stats = [
    { number: '100K+', label: 'Happy Customers' },
    { number: '150+', label: 'Unique Fragrances' },
    { number: '25+', label: 'Countries Served' },
    { number: '98%', label: 'Customer Satisfaction' },
  ];

  return (
    <section id="about" className="py-20 bg-midnight relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" 
             style={{
               backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4af37' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
             }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-pearl mb-4">
            Our <span className="text-champagne">Story</span>
          </h2>
          <p className="text-pearl/70 text-lg max-w-3xl mx-auto leading-relaxed">
            From a small artisan workshop to a globally recognized fragrance house, 
            our journey has been guided by passion, authenticity, and an unwavering 
            commitment to creating exceptional olfactory experiences.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="bg-smoke/30 rounded-2xl p-6 border border-champagne/20 hover:border-champagne/50 transition-all duration-300">
                <motion.div
                  initial={{ scale: 1 }}
                  whileInView={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="text-3xl lg:text-4xl font-bold text-champagne mb-2"
                >
                  {stat.number}
                </motion.div>
                <div className="text-pearl/80 font-medium">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Timeline Section */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="font-playfair text-2xl lg:text-3xl font-bold text-pearl text-center mb-12"
          >
            Our <span className="text-champagne">Journey</span>
          </motion.h3>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-champagne/30 lg:transform lg:-translate-x-1/2" />

            <div className="space-y-12">
              {timelineEvents.map((event, index) => (
                <motion.div
                  key={event.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-4 lg:left-1/2 w-8 h-8 bg-champagne rounded-full flex items-center justify-center lg:transform lg:-translate-x-1/2 z-10">
                    <div className="text-midnight">
                      {event.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`ml-16 lg:ml-0 lg:w-1/2 ${
                    index % 2 === 0 ? 'lg:pr-16' : 'lg:pl-16'
                  }`}>
                    <Card className="bg-smoke/30 border-champagne/20 hover:border-champagne/50 transition-all duration-300">
                      <CardContent className="p-6">
                        <Badge className="bg-champagne text-midnight font-bold mb-3">
                          {event.year}
                        </Badge>
                        <h4 className="font-playfair text-xl font-bold text-pearl mb-2">
                          {event.title}
                        </h4>
                        <p className="text-pearl/70">
                          {event.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="font-playfair text-2xl lg:text-3xl font-bold text-pearl text-center mb-12">
            Our <span className="text-champagne">Values</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Card className="bg-smoke/30 border-champagne/20 hover:border-champagne/50 transition-all duration-300 h-full">
                  <CardContent className="p-6 text-center">
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      transition={{ duration: 0.3 }}
                      className="text-4xl mb-4"
                    >
                      {value.icon}
                    </motion.div>
                    <h4 className="font-bold text-pearl text-lg mb-3">
                      {value.title}
                    </h4>
                    <p className="text-pearl/70 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-champagne/10 to-gold-light/10 rounded-2xl p-8 border border-champagne/30">
            <h4 className="font-playfair text-2xl font-bold text-pearl mb-4">
              Join Our Fragrance Journey
            </h4>
            <p className="text-pearl/70 mb-6 max-w-2xl mx-auto">
              Become part of our story and discover how the perfect fragrance 
              can transform moments into memories.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="luxury-button px-8 py-4 text-lg font-semibold rounded-lg"
            >
              Explore Our Collection
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
