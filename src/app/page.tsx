'use client';

import { motion } from 'framer-motion';
import { Heart, Sparkles, Zap, Crown, ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';

const categories = [
  {
    id: 'basic',
    name: 'Basic Invitations',
    price: 'From $29',
    description: 'Simple, minimal design with soft colors and modern fonts',
    features: ['Clean templates', 'Quick turnaround', 'Digital format', 'Basic customization'],
    icon: Heart,
    color: 'from-pink-500 to-rose-500',
    popular: false,
  },
  {
    id: 'premium',
    name: 'Premium Invitations',
    price: 'From $79',
    description: 'Detailed designs with cultural themes and RSVP integration',
    features: ['Custom backgrounds', 'Cultural themes', 'RSVP + QR code', 'Print + Digital'],
    icon: Sparkles,
    color: 'from-purple-500 to-indigo-500',
    popular: true,
  },
  {
    id: 'luxury',
    name: 'Luxury Invitations',
    price: 'From $199',
    description: 'Fully customized with animations and premium finishes',
    features: ['Custom design', 'Animated version', 'Gold foil textures', 'Personal monogram'],
    icon: Crown,
    color: 'from-yellow-500 to-orange-500',
    popular: false,
  },
];

const testimonials = [
  {
    name: 'Sarah & Michael',
    text: 'The premium package was perfect! Our guests loved the QR code feature.',
    image: '/api/placeholder/60/60',
  },
  {
    name: 'Priya & James',
    text: 'Beautiful cultural themes that honored both our traditions. Highly recommend!',
    image: '/api/placeholder/60/60',
  },
  {
    name: 'Emma & David',
    text: 'The luxury animated invitation was absolutely stunning. Worth every penny!',
    image: '/api/placeholder/60/60',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-rose-500" />
              <span className="text-2xl font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
                InviteAZ
              </span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="#templates" className="text-gray-700 hover:text-rose-500 transition-colors">
                Templates
              </Link>
              <Link href="#pricing" className="text-gray-700 hover:text-rose-500 transition-colors">
                Pricing
              </Link>
              <Link href="#about" className="text-gray-700 hover:text-rose-500 transition-colors">
                About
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

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl font-bold text-gray-900 mb-6"
            >
              Netflix for{' '}
              <span className="bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
                Wedding Invitations
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
            >
              Choose your style, we personalize it. Modern, eco-friendly wedding invitations
              with both digital and print options. Save trees, save time, save money.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all flex items-center justify-center">
                Browse Templates
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full text-lg font-semibold hover:border-rose-500 hover:text-rose-500 transition-all">
                View Samples
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section id="templates" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Choose Your Perfect Style
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From simple elegance to luxury animations, we have the perfect invitation for every couple
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-8 border-2 ${
                    category.popular ? 'border-purple-500' : 'border-gray-200'
                  }`}
                >
                  {category.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                        Most Popular
                      </span>
                    </div>
                  )}
                  
                  <div className={`inline-flex p-3 rounded-full bg-gradient-to-r ${category.color} mb-6`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{category.name}</h3>
                  <p className="text-3xl font-bold text-gray-900 mb-4">{category.price}</p>
                  <p className="text-gray-600 mb-6">{category.description}</p>
                  
                  <ul className="space-y-3 mb-8">
                    {category.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <Check className="h-5 w-5 text-green-500 mr-3" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button className={`w-full py-3 rounded-full font-semibold transition-all ${
                    category.popular
                      ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white hover:shadow-lg'
                      : 'border-2 border-gray-300 text-gray-700 hover:border-rose-500 hover:text-rose-500'
                  }`}>
                    Choose This Style
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-r from-slate-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Simple 3-Step Process
            </h2>
            <p className="text-xl text-gray-600">
              From selection to delivery in just a few clicks
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Browse & Select',
                description: 'Choose from our curated collection of wedding invitation templates',
                icon: Sparkles,
              },
              {
                step: '2',
                title: 'Customize Details',
                description: 'Fill out your wedding details and personalize your invitation',
                icon: Heart,
              },
              {
                step: '3',
                title: 'Receive & Share',
                description: 'Get your beautiful invitation ready for digital sharing or printing',
                icon: Zap,
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white text-2xl font-bold mb-6">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Happy Couples
            </h2>
            <p className="text-xl text-gray-600">
              See what our couples say about their experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-gray-50 rounded-2xl p-8 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-rose-500 to-pink-500">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Create Your Perfect Invitation?
          </h2>
          <p className="text-xl text-pink-100 mb-8">
            Join thousands of couples who chose InviteAZ for their special day
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-rose-500 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all">
              Start Creating Now
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-rose-500 transition-all">
              View Sample Gallery
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <Heart className="h-8 w-8 text-rose-500" />
                <span className="text-2xl font-bold">InviteAZ</span>
              </div>
              <p className="text-gray-400">
                Modern, eco-friendly wedding invitations for the digital age.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-6">Products</h3>
              <ul className="space-y-3 text-gray-400">
                <li><Link href="#" className="hover:text-white transition-colors">Basic Invitations</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Premium Invitations</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Luxury Invitations</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Add-ons</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-6">Company</h3>
              <ul className="space-y-3 text-gray-400">
                <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">How It Works</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-6">Support</h3>
              <ul className="space-y-3 text-gray-400">
                <li><Link href="#" className="hover:text-white transition-colors">Help Center</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Refund Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 InviteAZ. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}