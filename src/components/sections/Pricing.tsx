'use client';

import { motion } from 'framer-motion';
import { Check, Zap, Crown, Rocket } from 'lucide-react';
import Button from '../ui/Button';
import { PricingTier } from '@/types';

const pricingTiers: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 29,
    period: 'month',
    description: 'Perfect for individuals exploring VR',
    features: [
      'Access to 100+ VR experiences',
      'HD resolution (1080p per eye)',
      'Basic hand tracking',
      'Community support',
      '5GB cloud storage',
      'Mobile app access'
    ],
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'pro',
    name: 'Professional',
    price: 79,
    period: 'month',
    description: 'Ideal for creators and professionals',
    features: [
      'Access to 500+ VR experiences',
      '4K resolution (2160p per eye)',
      'Advanced hand & eye tracking',
      'Priority support',
      '50GB cloud storage',
      'Desktop & mobile apps',
      'Custom avatar creation',
      'Collaboration tools',
      'Analytics dashboard'
    ],
    popular: true,
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 199,
    period: 'month',
    description: 'For teams and organizations',
    features: [
      'Unlimited VR experiences',
      '8K resolution (4320p per eye)',
      'Full body tracking',
      'Dedicated support manager',
      'Unlimited cloud storage',
      'All platform access',
      'White-label solutions',
      'Advanced collaboration',
      'Custom integrations',
      'API access',
      'Training & onboarding'
    ],
    gradient: 'from-orange-500 to-red-500'
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-32 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 lg:mb-24"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-blue-500/30 rounded-full px-4 py-2 mb-6"
          >
            <Crown className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-blue-300">Flexible Pricing Plans</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Choose Your
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              VR Journey
            </span>
          </h2>

          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Select the perfect plan for your virtual reality needs. Upgrade or downgrade at any time with no commitments.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className={`relative group ${tier.popular ? 'lg:scale-105' : ''}`}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Card Background */}
              <div className={`absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border rounded-3xl transition-all duration-300 ${
                tier.popular 
                  ? 'border-purple-500/50 shadow-2xl shadow-purple-500/20' 
                  : 'border-white/20 group-hover:border-white/30'
              }`} />

              {/* Gradient Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${tier.gradient} opacity-0 group-hover:opacity-5 rounded-3xl blur-xl transition-all duration-300`} />

              {/* Card Content */}
              <div className="relative p-8 lg:p-10">
                {/* Icon */}
                <div className="mb-6">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${tier.gradient} shadow-lg`}>
                    {tier.id === 'starter' && <Zap className="w-6 h-6 text-white" />}
                    {tier.id === 'pro' && <Crown className="w-6 h-6 text-white" />}
                    {tier.id === 'enterprise' && <Rocket className="w-6 h-6 text-white" />}
                  </div>
                </div>

                {/* Plan Name & Description */}
                <h3 className="text-2xl font-bold text-white mb-2">{tier.name}</h3>
                <p className="text-gray-400 mb-6">{tier.description}</p>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline">
                    <span className="text-4xl lg:text-5xl font-bold text-white">${tier.price}</span>
                    <span className="text-gray-400 ml-2">/{tier.period}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <div className={`flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-r ${tier.gradient} flex items-center justify-center mt-0.5`}>
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  variant={tier.popular ? 'primary' : 'outline'}
                  size="lg"
                  className="w-full"
                >
                  {tier.id === 'enterprise' ? 'Contact Sales' : 'Get Started'}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16 lg:mt-24"
        >
          <div className="bg-gradient-to-r from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-white mb-4">
              Need a custom solution?
            </h3>
            <p className="text-gray-400 mb-6">
              We offer tailored VR solutions for large organizations and specific use cases. 
              Contact our team to discuss your requirements.
            </p>
            <Button variant="outline">
              Contact Sales Team
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-12 opacity-60">
            <div className="text-sm text-gray-400">30-day money-back guarantee</div>
            <div className="w-1 h-1 bg-gray-600 rounded-full" />
            <div className="text-sm text-gray-400">Cancel anytime</div>
            <div className="w-1 h-1 bg-gray-600 rounded-full" />
            <div className="text-sm text-gray-400">24/7 support</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}