'use client';

import { motion } from 'framer-motion';
import { Play, Gamepad2, BookOpen, Briefcase, Heart } from 'lucide-react';
import ParticleField from '../animations/ParticleField';
import { GradientText } from '../animations/AnimatedText';
import Button from '../ui/Button';

const categories = [
  { icon: Gamepad2, label: 'Gaming', count: '150+', gradient: 'from-blue-500 to-cyan-500' },
  { icon: BookOpen, label: 'Education', count: '80+', gradient: 'from-purple-500 to-pink-500' },
  { icon: Briefcase, label: 'Training', count: '120+', gradient: 'from-green-500 to-emerald-500' },
  { icon: Heart, label: 'Wellness', count: '60+', gradient: 'from-red-500 to-rose-500' }
];

export default function ExperiencesHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-black via-purple-900/20 to-blue-900/20 pt-20">
      {/* Particle Field Background */}
      <ParticleField particleCount={80} />
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-blue-500/30 rounded-full px-4 py-2 mb-8"
          >
            <Play className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-300">VR Experiences</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          >
            <motion.span 
              className="block mb-4"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <GradientText gradient="from-white to-gray-300">
                Explore Infinite
              </GradientText>
            </motion.span>
            <motion.span 
              className="block"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
            >
              <GradientText gradient="from-blue-400 via-purple-400 to-pink-400" animate={true}>
                Virtual Worlds
              </GradientText>
            </motion.span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="text-lg sm:text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Discover a vast collection of immersive VR experiences designed to entertain, educate, 
            and inspire. From thrilling adventures to peaceful meditations, find your perfect virtual escape.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16"
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button size="lg" className="group">
                Start Exploring
                <Play className="w-5 h-5 ml-2 group-hover:scale-110 transition-transform" />
              </Button>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button variant="outline" size="lg" className="group">
                <Gamepad2 className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                Featured Games
              </Button>
            </motion.div>
          </motion.div>

          {/* Categories Preview */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {categories.map((category, index) => (
              <motion.div
                key={index}
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.5 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
              >
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-6 group-hover:border-white/30 transition-all duration-300">
                  {/* Gradient Glow */}
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 rounded-xl blur-xl transition-all duration-300`}
                    whileHover={{ opacity: 0.15, scale: 1.05 }}
                  />
                  
                  <div className="relative z-10 text-center">
                    <motion.div 
                      className="mb-4"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${category.gradient} shadow-lg`}>
                        <category.icon className="w-6 h-6 text-white" />
                      </div>
                    </motion.div>
                    
                    <h3 className="text-lg font-semibold text-white mb-1">
                      {category.label}
                    </h3>
                    
                    <p className={`text-sm font-medium bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent`}>
                      {category.count} experiences
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.7 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto mt-16"
          >
            {[
              { number: '500+', label: 'VR Experiences' },
              { number: '50+', label: 'Categories' },
              { number: '4.9/5', label: 'Average Rating' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ 
                  duration: 0.8, 
                  delay: 1.9 + index * 0.1,
                  type: 'spring',
                  stiffness: 200
                }}
              >
                <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2" />
        </div>
      </motion.div>
    </section>
  );
}