'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Globe, Users, Zap, Award, Clock } from 'lucide-react';
import { GradientText } from '../animations/AnimatedText';

const stats = [
  {
    icon: Users,
    number: '10M+',
    label: 'Active Users',
    description: 'Worldwide community of VR enthusiasts',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Globe,
    number: '150+',
    label: 'Countries',
    description: 'Global reach across all continents',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    icon: TrendingUp,
    number: '500%',
    label: 'Growth Rate',
    description: 'Year-over-year user growth',
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    icon: Zap,
    number: '99.9%',
    label: 'Uptime',
    description: 'Reliable service availability',
    gradient: 'from-yellow-500 to-orange-500'
  },
  {
    icon: Award,
    number: '50+',
    label: 'Awards',
    description: 'Industry recognition and accolades',
    gradient: 'from-red-500 to-rose-500'
  },
  {
    icon: Clock,
    number: '24/7',
    label: 'Support',
    description: 'Round-the-clock customer assistance',
    gradient: 'from-indigo-500 to-blue-500'
  }
];

export default function AboutStats() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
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
            <TrendingUp className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-300">Our Impact</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <motion.span 
              className="block mb-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <GradientText gradient="from-white to-gray-300">
                Numbers That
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
                Tell Our Story
              </GradientText>
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-lg text-gray-400 max-w-2xl mx-auto"
          >
            These metrics reflect our commitment to excellence and the trust our community places in us.
          </motion.p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                type: 'spring',
                stiffness: 100,
                damping: 12
              }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative"
            >
              {/* Card Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl group-hover:border-white/30 transition-all duration-300" />
              
              {/* Gradient Glow Effect */}
              <motion.div 
                className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 rounded-2xl blur-xl transition-all duration-300`}
                whileHover={{ opacity: 0.15, scale: 1.05 }}
              />
              
              {/* Card Content */}
              <div className="relative p-8 text-center">
                {/* Icon */}
                <motion.div 
                  className="mb-6"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${stat.gradient} shadow-lg mx-auto`}>
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                </motion.div>

                {/* Number */}
                <motion.div
                  className={`text-4xl lg:text-5xl font-bold mb-2 bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ 
                    duration: 0.8, 
                    delay: index * 0.1 + 0.3,
                    type: 'spring',
                    stiffness: 200
                  }}
                  viewport={{ once: true }}
                >
                  {stat.number}
                </motion.div>

                {/* Label */}
                <h3 className="text-xl font-semibold text-white mb-3">
                  {stat.label}
                </h3>
                
                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed">
                  {stat.description}
                </p>

                {/* Animated Progress Bar */}
                <motion.div
                  className="mt-4 h-1 bg-gray-800 rounded-full overflow-hidden"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  viewport={{ once: true }}
                >
                  <motion.div
                    className={`h-full bg-gradient-to-r ${stat.gradient} rounded-full`}
                    initial={{ width: '0%' }}
                    whileInView={{ width: '100%' }}
                    transition={{ 
                      duration: 1.5, 
                      delay: index * 0.1 + 0.7,
                      ease: 'easeOut'
                    }}
                    viewport={{ once: true }}
                  />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16 lg:mt-24"
        >
          <div className="bg-gradient-to-r from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-white mb-4">
              Join Our Growing Community
            </h3>
            <p className="text-gray-400 mb-6">
              Be part of the VR revolution and help us shape the future of virtual reality technology.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Get Started Today
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}