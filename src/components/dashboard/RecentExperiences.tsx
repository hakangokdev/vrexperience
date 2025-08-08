'use client';

import { motion } from 'framer-motion';
import { Play, Clock, Star, Calendar, ArrowRight } from 'lucide-react';
import { GradientText } from '../animations/AnimatedText';
import Button from '../ui/Button';
import Card3D from '../animations/Card3D';

// Mock recent experiences data
const recentExperiences = [
  {
    id: 1,
    title: 'Cosmic Explorer',
    category: 'Gaming',
    duration: '45 min',
    completedAt: '2024-01-20',
    rating: 5,
    progress: 100,
    image: '/api/placeholder/300/200',
    gradient: 'from-blue-500 to-cyan-500',
    description: 'Journey through the galaxy and discover alien worlds.'
  },
  {
    id: 2,
    title: 'Ancient Rome VR',
    category: 'Education',
    duration: '30 min',
    completedAt: '2024-01-19',
    rating: 4,
    progress: 100,
    image: '/api/placeholder/300/200',
    gradient: 'from-purple-500 to-pink-500',
    description: 'Walk through the streets of ancient Rome.'
  },
  {
    id: 3,
    title: 'Zen Garden',
    category: 'Wellness',
    duration: '20 min',
    completedAt: '2024-01-18',
    rating: 5,
    progress: 100,
    image: '/api/placeholder/300/200',
    gradient: 'from-green-500 to-emerald-500',
    description: 'Find peace in this virtual meditation space.'
  },
  {
    id: 4,
    title: 'Space Station Alpha',
    category: 'Training',
    duration: '60 min',
    completedAt: '2024-01-17',
    rating: 4,
    progress: 75,
    image: '/api/placeholder/300/200',
    gradient: 'from-orange-500 to-red-500',
    description: 'Learn to operate complex space equipment.'
  }
];

const continueWatching = [
  {
    id: 5,
    title: 'Underwater Expedition',
    category: 'Adventure',
    duration: '90 min',
    progress: 35,
    timeLeft: '58 min',
    image: '/api/placeholder/300/200',
    gradient: 'from-cyan-500 to-blue-500',
    description: 'Explore the depths of the ocean.'
  },
  {
    id: 6,
    title: 'Medieval Castle',
    category: 'History',
    duration: '40 min',
    progress: 60,
    timeLeft: '16 min',
    image: '/api/placeholder/300/200',
    gradient: 'from-yellow-500 to-orange-500',
    description: 'Experience life in a medieval fortress.'
  }
];

export default function RecentExperiences() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="space-y-8"
    >
      {/* Continue Watching Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">
            <GradientText gradient="from-blue-400 to-purple-400">
              Continue Watching
            </GradientText>
          </h2>
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
            View All
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {continueWatching.map((experience, index) => (
            <motion.div
              key={experience.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card3D intensity={0.6}>
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-xl overflow-hidden group hover:border-white/30 transition-all duration-300 cursor-pointer">
                  {/* Gradient Glow */}
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-br ${experience.gradient} opacity-0 rounded-xl blur-xl transition-all duration-300`}
                    whileHover={{ opacity: 0.1, scale: 1.05 }}
                  />
                  
                  <div className="relative z-10">
                    {/* Image Placeholder */}
                    <div className="relative h-32 bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden">
                      <div className={`absolute inset-0 bg-gradient-to-br ${experience.gradient} opacity-20`} />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Play className="w-8 h-8 text-white/60 group-hover:scale-110 transition-transform" />
                      </div>
                      
                      {/* Progress Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                        <div className="w-full bg-gray-700 rounded-full h-1">
                          <motion.div
                            className={`bg-gradient-to-r ${experience.gradient} h-1 rounded-full`}
                            initial={{ width: '0%' }}
                            animate={{ width: `${experience.progress}%` }}
                            transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                          />
                        </div>
                        <div className="text-xs text-white mt-1">
                          {experience.progress}% complete • {experience.timeLeft} left
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-xs font-medium px-2 py-1 rounded-full bg-gradient-to-r ${experience.gradient} text-white`}>
                          {experience.category}
                        </span>
                        <div className="flex items-center space-x-1 text-xs text-gray-400">
                          <Clock className="w-3 h-3" />
                          <span>{experience.duration}</span>
                        </div>
                      </div>

                      <h3 className="font-semibold text-white mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                        {experience.title}
                      </h3>
                      
                      <p className="text-sm text-gray-400 line-clamp-2">
                        {experience.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Card3D>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Recently Completed Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">
            <GradientText gradient="from-green-400 to-emerald-400">
              Recently Completed
            </GradientText>
          </h2>
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
            View All
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {recentExperiences.map((experience, index) => (
            <motion.div
              key={experience.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
            >
              <Card3D intensity={0.5}>
                <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden group hover:border-white/20 transition-all duration-300 cursor-pointer">
                  {/* Gradient Glow */}
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-br ${experience.gradient} opacity-0 rounded-xl blur-xl transition-all duration-300`}
                    whileHover={{ opacity: 0.08, scale: 1.05 }}
                  />
                  
                  <div className="relative z-10">
                    {/* Image Placeholder */}
                    <div className="relative h-28 bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden">
                      <div className={`absolute inset-0 bg-gradient-to-br ${experience.gradient} opacity-20`} />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Play className="w-6 h-6 text-white/60" />
                      </div>
                      
                      {/* Completed Badge */}
                      <div className="absolute top-2 right-2">
                        <div className="bg-green-500 text-white text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                          <span>✓</span>
                          <span>Completed</span>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-xs font-medium px-2 py-1 rounded-full bg-gradient-to-r ${experience.gradient} text-white`}>
                          {experience.category}
                        </span>
                        <div className="flex items-center space-x-2">
                          <div className="flex items-center space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${
                                  i < experience.rating
                                    ? 'text-yellow-400 fill-current'
                                    : 'text-gray-600'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      <h3 className="font-semibold text-white mb-1">
                        {experience.title}
                      </h3>
                      
                      <p className="text-sm text-gray-400 mb-3 line-clamp-2">
                        {experience.description}
                      </p>

                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{experience.duration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-3 h-3" />
                          <span>{new Date(experience.completedAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card3D>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <Card3D intensity={0.4}>
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Button className="group">
                <Play className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                Browse All Experiences
              </Button>
              
              <Button variant="outline" className="group">
                <Star className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                My Favorites
              </Button>
              
              <Button variant="outline" className="group">
                <Calendar className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                View History
              </Button>
            </div>
          </div>
        </Card3D>
      </motion.div>
    </motion.div>
  );
}