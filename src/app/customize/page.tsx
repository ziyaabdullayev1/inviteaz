'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Calendar, MapPin, Users, Palette, Download, ArrowLeft, Check } from 'lucide-react';
import Link from 'next/link';

interface FormData {
  // Couple Details
  bride: string;
  groom: string;
  
  // Event Details
  eventDate: string;
  eventTime: string;
  venue: string;
  venueAddress: string;
  
  // RSVP Details
  rsvpDate: string;
  rsvpEmail: string;
  rsvpPhone: string;
  
  // Additional Details
  dressCode: string;
  specialNote: string;
  weddingWebsite: string;
  
  // Design Preferences
  colorScheme: string;
  fontStyle: string;
  template: string;
}

const colorSchemes = [
  { id: 'rose-gold', name: 'Rose Gold', colors: ['#F43F5E', '#FB7185', '#FDF2F8'] },
  { id: 'lavender', name: 'Lavender', colors: ['#8B5CF6', '#A78BFA', '#F3E8FF'] },
  { id: 'sage', name: 'Sage Green', colors: ['#10B981', '#34D399', '#ECFDF5'] },
  { id: 'navy', name: 'Navy Blue', colors: ['#1E40AF', '#3B82F6', '#EFF6FF'] },
  { id: 'burgundy', name: 'Burgundy', colors: ['#DC2626', '#EF4444', '#FEF2F2'] },
  { id: 'champagne', name: 'Champagne', colors: ['#D97706', '#F59E0B', '#FFFBEB'] },
];

const fontStyles = [
  { id: 'elegant', name: 'Elegant Serif', preview: 'Aa' },
  { id: 'modern', name: 'Modern Sans', preview: 'Aa' },
  { id: 'script', name: 'Script', preview: 'Aa' },
  { id: 'classic', name: 'Classic', preview: 'Aa' },
];

export default function Customize() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    bride: '',
    groom: '',
    eventDate: '',
    eventTime: '',
    venue: '',
    venueAddress: '',
    rsvpDate: '',
    rsvpEmail: '',
    rsvpPhone: '',
    dressCode: '',
    specialNote: '',
    weddingWebsite: '',
    colorScheme: 'rose-gold',
    fontStyle: 'elegant',
    template: 'minimalist-floral',
  });

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const steps = [
    { id: 1, name: 'Couple Details', icon: Heart },
    { id: 2, name: 'Event Details', icon: Calendar },
    { id: 3, name: 'RSVP Info', icon: Users },
    { id: 4, name: 'Design', icon: Palette },
    { id: 5, name: 'Review', icon: Check },
  ];

  const nextStep = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-rose-500" />
              <span className="text-2xl font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
                InviteAZ
              </span>
            </Link>
            <Link href="/templates" className="flex items-center space-x-2 text-gray-600 hover:text-rose-500 transition-colors">
              <ArrowLeft className="h-4 w-4" />
              Back to Templates
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-center space-x-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;
              
              return (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-rose-500 to-pink-500 border-rose-500 text-white'
                      : isCompleted
                      ? 'bg-green-500 border-green-500 text-white'
                      : 'border-gray-300 text-gray-400'
                  }`}>
                    {isCompleted ? <Check className="h-6 w-6" /> : <Icon className="h-6 w-6" />}
                  </div>
                  <span className={`ml-3 font-medium ${
                    isActive ? 'text-rose-500' : isCompleted ? 'text-green-500' : 'text-gray-400'
                  }`}>
                    {step.name}
                  </span>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-0.5 mx-8 ${
                      isCompleted ? 'bg-green-500' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Step 1: Couple Details */}
          {currentStep === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Tell Us About You</h2>
                <p className="text-gray-600">Let's start with the happy couple's details</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bride's Name
                  </label>
                  <input
                    type="text"
                    value={formData.bride}
                    onChange={(e) => updateFormData('bride', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                    placeholder="Enter bride's name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Groom's Name
                  </label>
                  <input
                    type="text"
                    value={formData.groom}
                    onChange={(e) => updateFormData('groom', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                    placeholder="Enter groom's name"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 2: Event Details */}
          {currentStep === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Event Details</h2>
                <p className="text-gray-600">When and where is your special day?</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Wedding Date
                  </label>
                  <input
                    type="date"
                    value={formData.eventDate}
                    onChange={(e) => updateFormData('eventDate', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Time
                  </label>
                  <input
                    type="time"
                    value={formData.eventTime}
                    onChange={(e) => updateFormData('eventTime', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Venue Name
                </label>
                <input
                  type="text"
                  value={formData.venue}
                  onChange={(e) => updateFormData('venue', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  placeholder="e.g., The Grand Ballroom"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Venue Address
                </label>
                <textarea
                  value={formData.venueAddress}
                  onChange={(e) => updateFormData('venueAddress', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  placeholder="Enter full venue address"
                />
              </div>
            </motion.div>
          )}

          {/* Step 3: RSVP Details */}
          {currentStep === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">RSVP Information</h2>
                <p className="text-gray-600">How should guests respond?</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    RSVP Deadline
                  </label>
                  <input
                    type="date"
                    value={formData.rsvpDate}
                    onChange={(e) => updateFormData('rsvpDate', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    RSVP Email
                  </label>
                  <input
                    type="email"
                    value={formData.rsvpEmail}
                    onChange={(e) => updateFormData('rsvpEmail', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                    placeholder="rsvp@yourwedding.com"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  RSVP Phone (Optional)
                </label>
                <input
                  type="tel"
                  value={formData.rsvpPhone}
                  onChange={(e) => updateFormData('rsvpPhone', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Dress Code (Optional)
                </label>
                <input
                  type="text"
                  value={formData.dressCode}
                  onChange={(e) => updateFormData('dressCode', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  placeholder="e.g., Black Tie, Cocktail, Beach Formal"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Special Note (Optional)
                </label>
                <textarea
                  value={formData.specialNote}
                  onChange={(e) => updateFormData('specialNote', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  placeholder="Any special message for your guests..."
                />
              </div>
            </motion.div>
          )}

          {/* Step 4: Design Preferences */}
          {currentStep === 4 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Design Your Style</h2>
                <p className="text-gray-600">Choose colors and fonts that match your vision</p>
              </div>
              
              {/* Color Scheme */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Color Scheme</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {colorSchemes.map((scheme) => (
                    <button
                      key={scheme.id}
                      onClick={() => updateFormData('colorScheme', scheme.id)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        formData.colorScheme === scheme.id
                          ? 'border-rose-500 bg-rose-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex space-x-1 mb-2">
                        {scheme.colors.map((color, idx) => (
                          <div
                            key={idx}
                            className="w-8 h-8 rounded-full"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                      <span className="text-sm font-medium text-gray-900">{scheme.name}</span>
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Font Style */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Font Style</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {fontStyles.map((font) => (
                    <button
                      key={font.id}
                      onClick={() => updateFormData('fontStyle', font.id)}
                      className={`p-4 rounded-lg border-2 text-center transition-all ${
                        formData.fontStyle === font.id
                          ? 'border-rose-500 bg-rose-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="text-3xl mb-2">{font.preview}</div>
                      <span className="text-sm font-medium text-gray-900">{font.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 5: Review */}
          {currentStep === 5 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Review Your Details</h2>
                <p className="text-gray-600">Please review your information before submitting</p>
              </div>
              
              {/* Review Content */}
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Couple Details</h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div><span className="font-medium">Bride:</span> {formData.bride}</div>
                    <div><span className="font-medium">Groom:</span> {formData.groom}</div>
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Event Details</h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div><span className="font-medium">Date:</span> {formData.eventDate}</div>
                    <div><span className="font-medium">Time:</span> {formData.eventTime}</div>
                    <div><span className="font-medium">Venue:</span> {formData.venue}</div>
                    <div><span className="font-medium">Address:</span> {formData.venueAddress}</div>
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">RSVP Information</h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div><span className="font-medium">RSVP By:</span> {formData.rsvpDate}</div>
                    <div><span className="font-medium">Email:</span> {formData.rsvpEmail}</div>
                    {formData.rsvpPhone && <div><span className="font-medium">Phone:</span> {formData.rsvpPhone}</div>}
                    {formData.dressCode && <div><span className="font-medium">Dress Code:</span> {formData.dressCode}</div>}
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <button className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-12 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all flex items-center mx-auto">
                  <Download className="mr-2 h-5 w-5" />
                  Submit & Generate Invitation
                </button>
                <p className="text-sm text-gray-600 mt-4">
                  We'll prepare your invitation and send you a preview within 24 hours.
                </p>
              </div>
            </motion.div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-8 border-t border-gray-200 mt-8">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                currentStep === 1
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-700 border-2 border-gray-300 hover:border-rose-500 hover:text-rose-500'
              }`}
            >
              Previous
            </button>
            
            {currentStep < 5 ? (
              <button
                onClick={nextStep}
                className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all"
              >
                Next Step
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
