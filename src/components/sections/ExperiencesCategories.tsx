'use client';

import { motion } from 'framer-motion';
import { Gamepad2, BookOpen, Briefcase, Heart, Zap, Users } from 'lucide-react';
import Card3D from '../animations/Card3D';
import { GradientText } from '../animations/AnimatedText';

const categories = [
  {
    icon: Gamepad2,
    title: 'Gaming',
    description: 'Immersive VR games and interactive experiences',
    count: '150+',
    gradient: 'from-blue-500 to-cyan-500',
    experiences: ['Action Adventures', 'Puzzle Games', 'Racing Simulators', 'RPG Worlds']
  },
  {
    icon: BookOpen,
    title: 'Education',
    description: 'Learn through immersive virtual environments',
    count: '80+',
    gradient: 'from-purple-500 to-pink-500',
    experiences: ['History Tours', 'Science Labs', 'Language Learning', 'Art Galleries']
  },
  {
    icon: Briefcase,
    title: 'Training',
    description: 'Professional skill development in VR',
    count: '120+',
    gradient: 'from-green-500 to-emerald-500',
    experiences: ['Medical Training', 'Safety Drills', 'Technical Skills', 'Soft Skills']
  },
  {
    icon: Heart,
    title: 'Wellness',
    description: 'Relaxation and mindfulness experiences',
    count: '60+',
    gradient: 'from-red-500 to-rose-500',
    experiences: ['Meditation', 'Yoga Sessions', 'Nature Escapes', 'Stress Relief']
  },
  {
    icon: Zap,
    title: 'Entertainment',
    description: 'Movies, concerts, and live events in VR',
    count: '90+',
    gradient: 'from-yellow-500 to-orange-500',
    experiences: ['Virtual Concerts', '360° Movies', 'Live Events', 'Comedy Shows']
  },
  {
    icon: Users,
    title: 'Social',
    description: 'Connect with others in virtual spaces',
    count: '70+',
    gradient: 'from-indigo-500 to-blue-500',
    experiences: ['Virtual Meetups', 'Multiplayer Games', 'Social Worlds', 'Conferences']
  }
];

export default function ExperiencesCategories() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(147,51,234,0.05),transparent_50%)]" />
      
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
            <Gamepad2 className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-300">Experience Categories</span>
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
                Choose Your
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
                Adventure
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
            Explore our diverse collection of VR experiences across multiple categories, 
            each designed to transport you to new worlds and possibilities.
          </motion.p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotateY: 45 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                type: 'spring',
                stiffness: 100,
                damping: 12
              }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <Card3D intensity={0.8} className="h-full">
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-8 group-hover:border-white/30 transition-all duration-300 h-full">
                  {/* Gradient Glow */}
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 rounded-2xl blur-xl transition-all duration-300`}
                    whileHover={{ opacity: 0.15, scale: 1.05 }}
                  />
                  
                  <div className="relative z-10 h-full flex flex-col">
                    {/* Icon and Count */}
                    <div className="flex items-center justify-between mb-6">
                      <motion.div 
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                      >
                        <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${category.gradient} shadow-lg`}>
                          <category.icon className="w-8 h-8 text-white" />
                        </div>
                      </motion.div>
                      
                      <div className={`text-2xl font-bold bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent`}>
                        {category.count}
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-semibold text-white mb-3">
                      <GradientText gradient={category.gradient}>
                        {category.title}
                      </GradientText>
                    </h3>
                    
                    <p className="text-gray-400 mb-6 flex-grow">
                      {category.description}
                    </p>

                    {/* Experience Types */}
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium text-gray-300 mb-3">Popular Experiences:</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {category.experiences.map((exp, expIndex) => (
                          <div
                            key={expIndex}
                            className="text-xs text-gray-400 bg-white/5 rounded-lg px-3 py-2 border border-white/10"
                          >
                            {exp}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Hover Action */}
                    <motion.div
                      className="mt-6 opacity-0 group-hover:opacity-100 transition-all duration-300"
                      initial={{ y: 10 }}
                      whileHover={{ y: 0 }}
                    >
                      <button className={`w-full py-3 bg-gradient-to-r ${category.gradient} text-white font-medium rounded-lg hover:shadow-lg transition-all duration-200`}>
                        Explore {category.title}
                      </button>
                    </motion.div>
                  </div>
                </div>
              </Card3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}