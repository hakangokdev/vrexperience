'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Clock, Trophy, Target, Play, Star } from 'lucide-react';
import { GradientText } from '../animations/AnimatedText';
import Card3D from '../animations/Card3D';

// Mock activity data
const activityData = {
  thisWeek: {
    hoursPlayed: 24,
    experiencesCompleted: 8,
    achievementsUnlocked: 3,
    averageRating: 4.8
  },
  lastWeek: {
    hoursPlayed: 18,
    experiencesCompleted: 6,
    achievementsUnlocked: 2,
    averageRating: 4.6
  },
  weeklyGoal: {
    target: 30,
    current: 24
  },
  recentAchievements: [
    { name: 'VR Explorer', description: 'Complete 50 experiences', date: '2 days ago', icon: '🏆' },
    { name: 'Time Traveler', description: 'Spend 100+ hours in VR', date: '1 week ago', icon: '⏰' },
    { name: 'Social Butterfly', description: 'Join 10 multiplayer sessions', date: '2 weeks ago', icon: '👥' }
  ]
};

export default function ActivityStats() {
  const weeklyProgress = (activityData.weeklyGoal.current / activityData.weeklyGoal.target) * 100;
  
  const stats = [
    {
      title: 'Hours This Week',
      value: activityData.thisWeek.hoursPlayed,
      change: activityData.thisWeek.hoursPlayed - activityData.lastWeek.hoursPlayed,
      icon: Clock,
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Experiences Completed',
      value: activityData.thisWeek.experiencesCompleted,
      change: activityData.thisWeek.experiencesCompleted - activityData.lastWeek.experiencesCompleted,
      icon: Play,
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'New Achievements',
      value: activityData.thisWeek.achievementsUnlocked,
      change: activityData.thisWeek.achievementsUnlocked - activityData.lastWeek.achievementsUnlocked,
      icon: Trophy,
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      title: 'Average Rating',
      value: activityData.thisWeek.averageRating,
      change: +(activityData.thisWeek.averageRating - activityData.lastWeek.averageRating).toFixed(1),
      icon: Star,
      gradient: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">
          <GradientText gradient="from-blue-400 to-purple-400">
            Activity Overview
          </GradientText>
        </h2>
        <div className="text-sm text-gray-400">This week vs last week</div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Card3D intensity={0.5}>
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-6 group hover:border-white/30 transition-all duration-300">
                {/* Gradient Glow */}
                <motion.div 
                  className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 rounded-xl blur-xl transition-all duration-300`}
                  whileHover={{ opacity: 0.1, scale: 1.05 }}
                />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.gradient}`}>
                      <stat.icon className="w-5 h-5 text-white" />
                    </div>
                    
                    {/* Change Indicator */}
                    <div className={`flex items-center space-x-1 text-xs ${
                      stat.change > 0 ? 'text-green-400' : stat.change < 0 ? 'text-red-400' : 'text-gray-400'
                    }`}>
                      <TrendingUp className={`w-3 h-3 ${stat.change < 0 ? 'rotate-180' : ''}`} />
                      <span>{stat.change > 0 ? '+' : ''}{stat.change}</span>
                    </div>
                  </div>

                  {/* Value */}
                  <div className="mb-2">
                    <div className={`text-2xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                      {stat.value}{stat.title === 'Average Rating' ? '/5' : ''}
                    </div>
                  </div>

                  {/* Title */}
                  <div className="text-sm text-gray-400">{stat.title}</div>
                </div>
              </div>
            </Card3D>
          </motion.div>
        ))}
      </div>

      {/* Weekly Goal Progress */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <Card3D intensity={0.4}>
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Weekly Goal</h3>
                  <p className="text-sm text-gray-400">VR Hours Target</p>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-2xl font-bold text-white">
                  {activityData.weeklyGoal.current}h
                </div>
                <div className="text-sm text-gray-400">
                  of {activityData.weeklyGoal.target}h
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="relative">
              <div className="w-full bg-gray-700 rounded-full h-3">
                <motion.div
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: `${weeklyProgress}%` }}
                  transition={{ duration: 1.5, delay: 0.6 }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-400 mt-2">
                <span>{Math.round(weeklyProgress)}% complete</span>
                <span>{activityData.weeklyGoal.target - activityData.weeklyGoal.current}h remaining</span>
              </div>
            </div>
          </div>
        </Card3D>
      </motion.div>

      {/* Recent Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <Card3D intensity={0.4}>
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
              <Trophy className="w-5 h-5 text-yellow-400" />
              <span>Recent Achievements</span>
            </h3>
            
            <div className="space-y-4">
              {activityData.recentAchievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className="flex items-center space-x-4 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-200"
                >
                  <div className="text-2xl">{achievement.icon}</div>
                  <div className="flex-1">
                    <div className="font-medium text-white">{achievement.name}</div>
                    <div className="text-sm text-gray-400">{achievement.description}</div>
                  </div>
                  <div className="text-xs text-gray-500">{achievement.date}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </Card3D>
      </motion.div>
    </motion.div>
  );
}