'use client';

import { motion } from 'framer-motion';
import { Heart, Sparkles, Crown, Check, X, Zap, Star } from 'lucide-react';
import Link from 'next/link';

const plans = [
  {
    id: 'basic',
    name: 'Basic Package',
    price: 29,
    originalPrice: null,
    description: 'Perfect for simple, elegant invitations',
    icon: Heart,
    color: 'from-pink-500 to-rose-500',
    popular: false,
    features: {
      included: [
        'Choose from 10+ clean templates',
        'Basic customization (names, date, venue)',
        'Digital format (PDF, PNG)',
        'Quick 24-hour turnaround',
        '2 rounds of revisions',
        'Email delivery',
        'Basic color customization',
      ],
      notIncluded: [
        'RSVP integration',
        'QR code generation',
        'Print-ready format',
        'Cultural themes',
        'Custom backgrounds',
        'Personal designer',
        'Animated version',
      ],
    },
  },
  {
    id: 'premium',
    name: 'Premium Package',
    price: 79,
    originalPrice: 99,
    description: 'Most popular choice with advanced features',
    icon: Sparkles,
    color: 'from-purple-500 to-indigo-500',
    popular: true,
    features: {
      included: [
        'Everything in Basic',
        'Choose from 50+ premium templates',
        'Cultural/religious themes available',
        'Custom backgrounds and patterns',
        'RSVP integration with tracking',
        'QR code for digital sharing',
        'Print + Digital formats',
        '48-hour turnaround',
        '5 rounds of revisions',
        'Advanced color schemes',
        'Multiple font options',
        'Venue map integration',
      ],
      notIncluded: [
        'Personal designer consultation',
        'Animated/video invitation',
        'Custom monogram design',
        'Gold foil effects',
        'Interactive website',
      ],
    },
  },
  {
    id: 'luxury',
    name: 'Luxury Package',
    price: 199,
    originalPrice: 299,
    description: 'Fully customized with premium features',
    icon: Crown,
    color: 'from-yellow-500 to-orange-500',
    popular: false,
    features: {
      included: [
        'Everything in Premium',
        'Dedicated personal designer',
        'Fully custom design from scratch',
        'Animated digital invitation',
        'Interactive wedding website',
        'Custom monogram/logo design',
        'Gold foil and embossed effects',
        'Video integration capabilities',
        '72-hour design process',
        'Unlimited revisions',
        'Priority support',
        'Wedding timeline integration',
        'Guest management system',
        'Social media ready formats',
      ],
      notIncluded: [],
    },
  },
];

const addOns = [
  {
    id: 'rush',
    name: 'Rush Delivery',
    price: 25,
    description: '12-hour turnaround',
    icon: Zap,
  },
  {
    id: 'print-package',
    name: 'Premium Print Package',
    price: 45,
    description: '50 printed invitations with envelopes',
    icon: Heart,
  },
  {
    id: 'extra-revisions',
    name: 'Extra Revisions',
    price: 15,
    description: '5 additional revision rounds',
    icon: Star,
  },
  {
    id: 'save-the-date',
    name: 'Save the Date Cards',
    price: 35,
    description: 'Matching save the date design',
    icon: Sparkles,
  },
];

const faqs = [
  {
    question: 'How long does it take to receive my invitation?',
    answer: 'Basic packages take 24 hours, Premium takes 48 hours, and Luxury takes 72 hours. Rush delivery is available for an additional fee.',
  },
  {
    question: 'Can I make changes after I submit my order?',
    answer: 'Yes! Each package includes revision rounds. Basic includes 2, Premium includes 5, and Luxury includes unlimited revisions.',
  },
  {
    question: 'Do you offer refunds?',
    answer: 'We offer a 100% satisfaction guarantee. If you\'re not happy with your invitation, we\'ll work with you until you love it or provide a full refund.',
  },
  {
    question: 'Can I get both digital and print versions?',
    answer: 'Premium and Luxury packages include both formats. Basic package customers can upgrade to include print-ready files.',
  },
  {
    question: 'Do you support different cultural themes?',
    answer: 'Yes! Our Premium and Luxury packages include cultural themes like Ottoman, Indian, Western Classic, and many more.',
  },
];

export default function Pricing() {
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
              <Link href="/templates" className="text-gray-700 hover:text-rose-500 transition-colors">
                Templates
              </Link>
              <Link href="/pricing" className="text-rose-500 font-semibold">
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
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Simple, Transparent Pricing
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Choose the perfect package for your wedding invitation needs. 
            All packages include our satisfaction guarantee and professional support.
          </motion.p>
        </div>

        {/* Pricing Plans */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className={`relative bg-white rounded-2xl shadow-xl overflow-hidden ${
                  plan.popular ? 'ring-4 ring-purple-500 scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <span className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className={`h-2 bg-gradient-to-r ${plan.color}`} />

                <div className="p-8">
                  {/* Plan Header */}
                  <div className="text-center mb-8">
                    <div className={`inline-flex p-4 rounded-full bg-gradient-to-r ${plan.color} mb-4`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <p className="text-gray-600 mb-4">{plan.description}</p>
                    
                    <div className="flex items-center justify-center space-x-2">
                      {plan.originalPrice && (
                        <span className="text-2xl text-gray-400 line-through">
                          ${plan.originalPrice}
                        </span>
                      )}
                      <span className="text-4xl font-bold text-gray-900">
                        ${plan.price}
                      </span>
                    </div>
                    {plan.originalPrice && (
                      <span className="text-green-600 font-semibold text-sm">
                        Save ${plan.originalPrice - plan.price}!
                      </span>
                    )}
                  </div>

                  {/* Features */}
                  <div className="space-y-4 mb-8">
                    {plan.features.included.map((feature, idx) => (
                      <div key={idx} className="flex items-start">
                        <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </div>
                    ))}
                    
                    {plan.features.notIncluded.length > 0 && (
                      <>
                        <div className="border-t border-gray-200 pt-4 mt-4">
                          <p className="text-xs text-gray-500 mb-3 uppercase tracking-wide font-semibold">
                            Not Included
                          </p>
                          {plan.features.notIncluded.slice(0, 3).map((feature, idx) => (
                            <div key={idx} className="flex items-start mb-2">
                              <X className="h-4 w-4 text-gray-400 mr-3 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-500 text-sm">{feature}</span>
                            </div>
                          ))}
                          {plan.features.notIncluded.length > 3 && (
                            <p className="text-xs text-gray-400 mt-2">
                              +{plan.features.notIncluded.length - 3} more features in higher tiers
                            </p>
                          )}
                        </div>
                      </>
                    )}
                  </div>

                  {/* CTA Button */}
                  <button className={`w-full py-4 rounded-full font-bold text-lg transition-all ${
                    plan.popular
                      ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white hover:shadow-xl'
                      : 'border-2 border-gray-300 text-gray-700 hover:border-rose-500 hover:text-rose-500'
                  }`}>
                    Choose {plan.name}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Add-ons Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-20"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Add-On Services</h2>
            <p className="text-gray-600">Enhance your invitation package with these optional extras</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {addOns.map((addon, index) => {
              const Icon = addon.icon;
              return (
                <div key={addon.id} className="text-center p-6 rounded-xl border-2 border-gray-200 hover:border-rose-500 transition-all">
                  <Icon className="h-8 w-8 text-rose-500 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-2">{addon.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{addon.description}</p>
                  <span className="text-2xl font-bold text-gray-900">+${addon.price}</span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600">Everything you need to know about our services</p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Money Back Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-12 text-center text-white"
        >
          <div className="max-w-2xl mx-auto">
            <div className="inline-flex p-3 bg-white/20 rounded-full mb-6">
              <Check className="h-8 w-8" />
            </div>
            <h2 className="text-3xl font-bold mb-4">100% Satisfaction Guarantee</h2>
            <p className="text-xl text-green-100 mb-6">
              We're so confident you'll love your invitation that we offer a full money-back guarantee. 
              If you're not completely satisfied, we'll refund your payment, no questions asked.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-green-600 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all">
                Start Your Order
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-green-600 transition-all">
                Contact Support
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
