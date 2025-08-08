'use client';

import { motion } from 'framer-motion';
import { Crown, Calendar, CreditCard, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';
import { GradientText } from '../animations/AnimatedText';
import Button from '../ui/Button';
import Card3D from '../animations/Card3D';

// Mock subscription data
const subscriptionData = {
  plan: 'Professional',
  status: 'active',
  nextBilling: '2024-02-15',
  amount: 79,
  currency: 'USD',
  features: [
    'Access to 500+ VR experiences',
    '4K resolution (2160p per eye)',
    'Advanced hand & eye tracking',
    'Priority support',
    '50GB cloud storage'
  ],
  usage: {
    experiences: { used: 47, limit: 500 },
    storage: { used: 23.5, limit: 50 },
    hours: { used: 156, limit: 'unlimited' }
  }
};

export default function SubscriptionCard() {
  const daysUntilBilling = Math.ceil((new Date(subscriptionData.nextBilling).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="space-y-6"
    >
      {/* Subscription Status Card */}
      <Card3D intensity={0.6}>
        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg">
                <Crown className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">
                  <GradientText gradient="from-purple-400 to-pink-400">
                    {subscriptionData.plan}
                  </GradientText>
                </h3>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span className="text-sm text-green-400 capitalize">{subscriptionData.status}</span>
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-2xl font-bold text-white">
                ${subscriptionData.amount}
              </div>
              <div className="text-sm text-gray-400">per month</div>
            </div>
          </div>

          {/* Next Billing */}
          <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-blue-500/30 rounded-lg p-4 mb-6">
            <div className="flex items-center space-x-3">
              <Calendar className="w-5 h-5 text-blue-400" />
              <div>
                <div className="text-sm text-gray-300">Next billing date</div>
                <div className="text-white font-medium">
                  {new Date(subscriptionData.nextBilling).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
                <div className="text-xs text-blue-400">
                  {daysUntilBilling} days remaining
                </div>
              </div>
            </div>
          </div>

          {/* Usage Stats */}
          <div className="space-y-4 mb-6">
            <h4 className="text-sm font-medium text-gray-300">Usage This Month</h4>
            
            {/* Experiences Used */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">VR Experiences</span>
                <span className="text-white">
                  {subscriptionData.usage.experiences.used} / {subscriptionData.usage.experiences.limit}
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <motion.div
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: `${(subscriptionData.usage.experiences.used / subscriptionData.usage.experiences.limit) * 100}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </div>
            </div>

            {/* Storage Used */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Cloud Storage</span>
                <span className="text-white">
                  {subscriptionData.usage.storage.used}GB / {subscriptionData.usage.storage.limit}GB
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <motion.div
                  className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: `${(subscriptionData.usage.storage.used / subscriptionData.usage.storage.limit) * 100}%` }}
                  transition={{ duration: 1, delay: 0.7 }}
                />
              </div>
            </div>

            {/* Hours Played */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Hours Played</span>
                <span className="text-white">
                  {subscriptionData.usage.hours.used}h / {subscriptionData.usage.hours.limit}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span className="text-sm text-green-400">Unlimited</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button variant="outline" size="sm" className="w-full group">
              <CreditCard className="w-4 h-4 mr-2" />
              Manage Billing
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button variant="ghost" size="sm" className="w-full text-gray-400 hover:text-white">
              View Plan Details
            </Button>
          </div>
        </div>
      </Card3D>

      {/* Upgrade Suggestion */}
      <Card3D intensity={0.4}>
        <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex-shrink-0">
              <AlertCircle className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <h4 className="text-lg font-semibold text-white mb-2">
                <GradientText gradient="from-yellow-400 to-orange-400">
                  Upgrade to Enterprise
                </GradientText>
              </h4>
              <p className="text-sm text-gray-300 mb-4">
                Get unlimited VR experiences, 8K resolution, and dedicated support for just $120 more per month.
              </p>
              <div className="space-y-2 mb-4">
                {[
                  'Unlimited VR experiences',
                  '8K resolution (4320p per eye)',
                  'Full body tracking',
                  'Dedicated support manager'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="w-3 h-3 text-green-400" />
                    <span className="text-xs text-gray-400">{feature}</span>
                  </div>
                ))}
              </div>
              <Button size="sm" className="w-full">
                Upgrade Now
              </Button>
            </div>
          </div>
        </div>
      </Card3D>

      {/* Quick Actions */}
      <Card3D intensity={0.4}>
        <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
          <h4 className="text-lg font-semibold text-white mb-4">Quick Actions</h4>
          <div className="space-y-3">
            <button className="w-full text-left p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-200 group">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300 group-hover:text-white">Download VR App</span>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </div>
            </button>
            
            <button className="w-full text-left p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-200 group">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300 group-hover:text-white">System Requirements</span>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </div>
            </button>
            
            <button className="w-full text-left p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-200 group">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300 group-hover:text-white">Contact Support</span>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </div>
            </button>
          </div>
        </div>
      </Card3D>
    </motion.div>
  );
}