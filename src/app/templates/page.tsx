'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Crown, Filter, Search } from 'lucide-react';
import Link from 'next/link';

const templates = [
  // Basic Templates
  {
    id: 'basic-1',
    name: 'Minimalist Floral',
    category: 'basic',
    price: 29,
    image: '/api/placeholder/300/400',
    description: 'Clean and elegant with soft pink florals',
    features: ['Digital format', 'Quick turnaround', '2 revisions'],
  },
  {
    id: 'basic-2',
    name: 'Modern Typography',
    category: 'basic',
    price: 29,
    image: '/api/placeholder/300/400',
    description: 'Bold typography with geometric elements',
    features: ['Digital format', 'Quick turnaround', '2 revisions'],
  },
  {
    id: 'basic-3',
    name: 'Watercolor Dreams',
    category: 'basic',
    price: 35,
    image: '/api/placeholder/300/400',
    description: 'Soft watercolor background with elegant fonts',
    features: ['Digital format', 'Quick turnaround', '2 revisions'],
  },
  // Premium Templates
  {
    id: 'premium-1',
    name: 'Ottoman Elegance',
    category: 'premium',
    price: 79,
    image: '/api/placeholder/300/400',
    description: 'Traditional Ottoman patterns with gold accents',
    features: ['RSVP integration', 'QR code', 'Print + Digital', 'Cultural themes'],
  },
  {
    id: 'premium-2',
    name: 'Indian Mandala',
    category: 'premium',
    price: 89,
    image: '/api/placeholder/300/400',
    description: 'Intricate mandala designs with vibrant colors',
    features: ['RSVP integration', 'QR code', 'Print + Digital', 'Cultural themes'],
  },
  {
    id: 'premium-3',
    name: 'Western Classic',
    category: 'premium',
    price: 85,
    image: '/api/placeholder/300/400',
    description: 'Timeless western elegance with serif fonts',
    features: ['RSVP integration', 'QR code', 'Print + Digital', 'Cultural themes'],
  },
  // Luxury Templates
  {
    id: 'luxury-1',
    name: 'Royal Monogram',
    category: 'luxury',
    price: 199,
    image: '/api/placeholder/300/400',
    description: 'Custom monogram with gold foil effects',
    features: ['Animated version', 'Personal designer', 'Gold foil', 'Custom monogram'],
  },
  {
    id: 'luxury-2',
    name: 'Interactive Story',
    category: 'luxury',
    price: 249,
    image: '/api/placeholder/300/400',
    description: 'Interactive website telling your love story',
    features: ['Animated version', 'Personal designer', 'Interactive elements', 'Video integration'],
  },
];

const categories = [
  { id: 'all', name: 'All Templates', icon: Heart },
  { id: 'basic', name: 'Basic', icon: Heart },
  { id: 'premium', name: 'Premium', icon: Sparkles },
  { id: 'luxury', name: 'Luxury', icon: Crown },
];

export default function Templates() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTemplates = templates.filter(template => {
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-rose-500" />
              <span className="text-2xl font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
                InviteAZ
              </span>
            </Link>
            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-700 hover:text-rose-500 transition-colors">
                Home
              </Link>
              <Link href="/templates" className="text-rose-500 font-semibold">
                Templates
              </Link>
              <Link href="#pricing" className="text-gray-700 hover:text-rose-500 transition-colors">
                Pricing
              </Link>
              <Link href="#contact" className="text-gray-700 hover:text-rose-500 transition-colors">
                Contact
              </Link>
            </nav>
            <button className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all">
              Get Started
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Wedding Invitation Templates
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our collection of beautiful, customizable wedding invitation templates.
            From minimalist designs to luxury animations, find the perfect style for your special day.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search templates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-rose-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex space-x-2">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{category.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTemplates.map((template, index) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden group"
            >
              {/* Template Image */}
              <div className="aspect-[3/4] bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    template.category === 'basic' ? 'bg-pink-100 text-pink-800' :
                    template.category === 'premium' ? 'bg-purple-100 text-purple-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {template.category.charAt(0).toUpperCase() + template.category.slice(1)}
                  </span>
                </div>
                {/* Placeholder for template preview */}
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  <div className="text-center">
                    <Heart className="h-12 w-12 mx-auto mb-2" />
                    <p className="text-sm">Template Preview</p>
                  </div>
                </div>
              </div>

              {/* Template Info */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-900">{template.name}</h3>
                  <span className="text-2xl font-bold text-gray-900">${template.price}</span>
                </div>
                <p className="text-gray-600 mb-4">{template.description}</p>
                
                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {template.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex space-x-3">
                  <button className="flex-1 bg-gradient-to-r from-rose-500 to-pink-500 text-white py-3 rounded-full font-semibold hover:shadow-lg transition-all">
                    Customize
                  </button>
                  <button className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-full font-semibold hover:border-rose-500 hover:text-rose-500 transition-all">
                    Preview
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredTemplates.length === 0 && (
          <div className="text-center py-16">
            <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No templates found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-20 text-center bg-gradient-to-r from-rose-500 to-pink-500 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Need Something Custom?</h2>
          <p className="text-xl text-pink-100 mb-8">
            Our luxury package includes a personal designer who will create a completely unique invitation just for you.
          </p>
          <button className="bg-white text-rose-500 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all">
            Contact Our Designers
          </button>
        </div>
      </div>
    </div>
  );
}
