'use client';

import { motion } from 'framer-motion';
import { Eye, Headphones, Gamepad2, Zap, Globe, Shield } from 'lucide-react';
import { Feature } from '@/types';
import Card3D from '../animations/Card3D';
import { GradientText } from '../animations/AnimatedText';

const features: Feature[] = [
  {
    id: '1',
    title: 'Ultra-High Resolution',
    description: 'Experience crystal-clear visuals with 4K per eye resolution and 120Hz refresh rate for the most immersive experience.',
    icon: Eye,
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    id: '2',
    title: 'Spatial Audio',
    description: 'Advanced 3D audio technology that creates realistic soundscapes, making you feel truly present in virtual worlds.',
    icon: Headphones,
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    id: '3',
    title: 'Intuitive Controls',
    description: 'Natural hand tracking and gesture recognition combined with haptic feedback for seamless interaction.',
    icon: Gamepad2,
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    id: '4',
    title: 'Lightning Fast',
    description: 'Zero latency tracking and instant response times powered by our proprietary VR processing engine.',
    icon: Zap,
    gradient: 'from-yellow-500 to-orange-500'
  },
  {
    id: '5',
    title: 'Global Platform',
    description: 'Connect with millions of users worldwide in shared virtual spaces and collaborative experiences.',
    icon: Globe,
    gradient: 'from-indigo-500 to-blue-500'
  },
  {
    id: '6',
    title: 'Secure & Private',
    description: 'Enterprise-grade security with end-to-end encryption ensuring your virtual experiences remain private.',
    icon: Shield,
    gradient: 'from-red-500 to-rose-500'
  }
];

export default function Features() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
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
            <Zap className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-300">Cutting-Edge Features</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <GradientText gradient="from-white to-gray-300">
                Revolutionary VR
              </GradientText>
            </motion.span>
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <GradientText gradient="from-blue-400 to-purple-400" animate={true}>
                Technology
              </GradientText>
            </motion.span>
          </h2>

          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Discover the advanced features that make our VR platform the most immersive 
            and powerful virtual reality experience available today.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 50, rotateX: 45 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
                type: 'spring',
                stiffness: 100,
                damping: 12
              }}
              viewport={{ once: true }}
              className="group relative"
            >
              <Card3D intensity={0.8} className="h-full">
                {/* Card Background with Glassmorphism */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl group-hover:border-white/20 transition-all duration-300" />
                
                {/* Gradient Glow Effect */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 rounded-2xl blur-xl transition-all duration-300`}
                  whileHover={{ opacity: 0.15, scale: 1.05 }}
                />
                
                {/* Card Content */}
                <div className="relative p-8 h-full flex flex-col">
                  {/* Icon */}
                  <motion.div
                    className="mb-6"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.gradient} shadow-lg`}>
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                  </motion.div>

                  {/* Content */}
                  <motion.h3
                    className="text-xl font-semibold text-white mb-4 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                  >
                    <GradientText gradient={feature.gradient}>
                      {feature.title}
                    </GradientText>
                  </motion.h3>
                  
                  <p className="text-gray-400 leading-relaxed flex-grow">
                    {feature.description}
                  </p>

                  {/* Hover Arrow */}
                  <motion.div
                    className="mt-6 opacity-0 group-hover:opacity-100 transition-all duration-300"
                    initial={{ x: -10 }}
                    whileHover={{ x: 5 }}
                  >
                    <span className={`text-sm font-medium bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent flex items-center`}>
                      Learn more
                      <motion.span
                        className="ml-1"
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    </span>
                  </motion.div>
                </div>
              </Card3D>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16 lg:mt-24"
        >
          <p className="text-gray-400 mb-6">
            Ready to experience the future of virtual reality?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Explore All Features
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}