'use client';

import { motion } from 'framer-motion';
import { Target, Eye, Heart, Lightbulb } from 'lucide-react';
import Card3D from '../animations/Card3D';
import { GradientText } from '../animations/AnimatedText';

const values = [
  {
    icon: Target,
    title: 'Innovation First',
    description: 'We push the boundaries of what\'s possible in virtual reality, constantly exploring new technologies and methodologies.',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Eye,
    title: 'User-Centric Design',
    description: 'Every decision we make is guided by our users\' needs, ensuring intuitive and accessible VR experiences.',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    icon: Heart,
    title: 'Ethical Technology',
    description: 'We believe in responsible innovation, prioritizing user privacy, safety, and well-being in all our products.',
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    icon: Lightbulb,
    title: 'Collaborative Spirit',
    description: 'We foster a culture of collaboration, both within our team and with the broader VR community.',
    gradient: 'from-yellow-500 to-orange-500'
  }
];

export default function AboutMission() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.05),transparent_50%),radial-gradient(circle_at_80%_20%,rgba(147,51,234,0.05),transparent_50%)]" />
      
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
            <Target className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-300">Our Mission & Values</span>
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
                Transforming Reality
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
                Through Innovation
              </GradientText>
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed"
          >
            Our mission is to democratize virtual reality technology, making it accessible, 
            intuitive, and transformative for individuals, businesses, and communities worldwide. 
            We envision a future where VR enhances human connection, creativity, and understanding.
          </motion.p>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-20"
        >
          <Card3D intensity={0.5}>
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-3xl p-8 lg:p-12 text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <blockquote className="text-xl lg:text-2xl text-gray-200 leading-relaxed mb-6 italic">
                  "We believe that virtual reality is not just about escaping reality, 
                  but about expanding it. Our technology empowers people to explore, 
                  create, and connect in ways previously unimaginable."
                </blockquote>
                <div className="text-blue-400 font-semibold">
                  — VRExperience Leadership Team
                </div>
              </motion.div>
            </div>
          </Card3D>
        </motion.div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <Card3D intensity={0.6} className="h-full">
                <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full group-hover:border-white/20 transition-all duration-300">
                  {/* Gradient Glow */}
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-br ${value.gradient} opacity-0 rounded-2xl blur-xl transition-all duration-300`}
                    whileHover={{ opacity: 0.1, scale: 1.05 }}
                  />
                  
                  <div className="relative z-10">
                    {/* Icon */}
                    <motion.div 
                      className="mb-6"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${value.gradient} shadow-lg`}>
                        <value.icon className="w-8 h-8 text-white" />
                      </div>
                    </motion.div>

                    {/* Content */}
                    <h3 className="text-xl font-semibold text-white mb-4">
                      <GradientText gradient={value.gradient}>
                        {value.title}
                      </GradientText>
                    </h3>
                    
                    <p className="text-gray-400 leading-relaxed">
                      {value.description}
                    </p>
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