'use client';

import { motion } from 'framer-motion';
import { User, Settings, Bell, LogOut } from 'lucide-react';
import { GradientText } from '../animations/AnimatedText';
import Button from '../ui/Button';

// Mock user data - in real app this would come from auth context
const userData = {
  name: 'John Doe',
  email: 'john@example.com',
  avatar: '/api/placeholder/80/80',
  joinDate: 'January 2024',
  level: 'VR Explorer',
  experiencesCompleted: 47,
  totalHours: 156
};

export default function DashboardHero() {
  return (
    <section className="relative pt-24 pb-12 bg-gradient-to-br from-black via-blue-900/20 to-purple-900/20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-8">
            {/* User Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex-1"
            >
              <div className="flex items-center space-x-6 mb-6">
                {/* Avatar */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                    {userData.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full blur-lg opacity-30 animate-pulse" />
                </motion.div>

                {/* User Details */}
                <div>
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-2xl sm:text-3xl font-bold mb-2"
                  >
                    Welcome back,{' '}
                    <GradientText gradient="from-blue-400 to-purple-400">
                      {userData.name.split(' ')[0]}
                    </GradientText>
                  </motion.h1>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="space-y-1"
                  >
                    <p className="text-gray-400">{userData.email}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>Member since {userData.joinDate}</span>
                      <span>•</span>
                      <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent font-medium">
                        {userData.level}
                      </span>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="grid grid-cols-2 sm:grid-cols-3 gap-4"
              >
                {[
                  { label: 'Experiences', value: userData.experiencesCompleted, suffix: '' },
                  { label: 'Hours Played', value: userData.totalHours, suffix: 'h' },
                  { label: 'Achievement Level', value: 12, suffix: '' }
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-center"
                  >
                    <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                      {stat.value}{stat.suffix}
                    </div>
                    <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row lg:flex-col gap-3"
            >
              <Button variant="outline" size="sm" className="group">
                <Settings className="w-4 h-4 mr-2 group-hover:rotate-90 transition-transform duration-300" />
                Settings
              </Button>
              
              <Button variant="outline" size="sm" className="group">
                <Bell className="w-4 h-4 mr-2 group-hover:animate-pulse" />
                Notifications
              </Button>
              
              <Button variant="ghost" size="sm" className="group text-red-400 hover:text-red-300">
                <LogOut className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                Sign Out
              </Button>
            </motion.div>
          </div>

          {/* Progress Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-8 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">VR Explorer Progress</h3>
              <span className="text-sm text-gray-400">Level 12 → 13</span>
            </div>
            
            <div className="relative">
              <div className="w-full bg-gray-700 rounded-full h-3">
                <motion.div
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: '75%' }}
                  transition={{ duration: 1.5, delay: 1 }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-400 mt-2">
                <span>2,340 XP</span>
                <span>3,000 XP needed</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}