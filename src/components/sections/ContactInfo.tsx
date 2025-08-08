'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Globe, Headphones } from 'lucide-react';
import Card3D from '../animations/Card3D';
import { GradientText } from '../animations/AnimatedText';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Our Office',
    details: [
      '123 VR Innovation Drive',
      'San Francisco, CA 94105',
      'United States'
    ],
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Phone,
    title: 'Call Us',
    details: [
      'Main: +1 (555) 123-4567',
      'Support: +1 (555) 123-4568',
      'Sales: +1 (555) 123-4569'
    ],
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    icon: Mail,
    title: 'Email Us',
    details: [
      'General: hello@vrexperience.com',
      'Support: support@vrexperience.com',
      'Press: press@vrexperience.com'
    ],
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    icon: Clock,
    title: 'Business Hours',
    details: [
      'Monday - Friday: 9:00 AM - 6:00 PM PST',
      'Saturday: 10:00 AM - 4:00 PM PST',
      'Sunday: Closed'
    ],
    gradient: 'from-yellow-500 to-orange-500'
  }
];

const supportChannels = [
  {
    icon: Headphones,
    title: '24/7 Live Support',
    description: 'Get instant help from our support team',
    action: 'Start Chat',
    gradient: 'from-blue-500 to-purple-500'
  },
  {
    icon: Globe,
    title: 'Knowledge Base',
    description: 'Find answers in our comprehensive guides',
    action: 'Browse Articles',
    gradient: 'from-purple-500 to-pink-500'
  }
];

export default function ContactInfo() {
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
            <MapPin className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-300">Contact Information</span>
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
                Multiple Ways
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
                to Connect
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
            Choose the method that works best for you. We're here to help and answer any questions you may have.
          </motion.p>
        </motion.div>

        {/* Contact Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <Card3D intensity={0.6} className="h-full">
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-8 group-hover:border-white/30 transition-all duration-300 h-full">
                  {/* Gradient Glow */}
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-br ${info.gradient} opacity-0 rounded-2xl blur-xl transition-all duration-300`}
                    whileHover={{ opacity: 0.1, scale: 1.05 }}
                  />
                  
                  <div className="relative z-10">
                    {/* Icon */}
                    <motion.div 
                      className="mb-6"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${info.gradient} shadow-lg`}>
                        <info.icon className="w-8 h-8 text-white" />
                      </div>
                    </motion.div>

                    {/* Title */}
                    <h3 className="text-xl font-semibold text-white mb-4">
                      <GradientText gradient={info.gradient}>
                        {info.title}
                      </GradientText>
                    </h3>
                    
                    {/* Details */}
                    <div className="space-y-2">
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-gray-400 text-sm">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </Card3D>
            </motion.div>
          ))}
        </div>

        {/* Support Channels */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-white mb-4">
              Need Immediate Help?
            </h3>
            <p className="text-gray-400">
              Our support team is available around the clock to assist you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {supportChannels.map((channel, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <Card3D intensity={0.5}>
                  <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-8 group-hover:border-white/30 transition-all duration-300 text-center">
                    {/* Gradient Glow */}
                    <motion.div 
                      className={`absolute inset-0 bg-gradient-to-br ${channel.gradient} opacity-0 rounded-2xl blur-xl transition-all duration-300`}
                      whileHover={{ opacity: 0.15, scale: 1.05 }}
                    />
                    
                    <div className="relative z-10">
                      {/* Icon */}
                      <motion.div 
                        className="mb-6"
                        whileHover={{ scale: 1.2, rotate: 10 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                      >
                        <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${channel.gradient} shadow-lg`}>
                          <channel.icon className="w-8 h-8 text-white" />
                        </div>
                      </motion.div>

                      {/* Content */}
                      <h4 className="text-xl font-semibold text-white mb-3">
                        <GradientText gradient={channel.gradient}>
                          {channel.title}
                        </GradientText>
                      </h4>
                      
                      <p className="text-gray-400 mb-6">
                        {channel.description}
                      </p>

                      {/* Action Button */}
                      <motion.button
                        className={`inline-flex items-center px-6 py-3 bg-gradient-to-r ${channel.gradient} text-white font-medium rounded-lg hover:shadow-lg transition-all duration-200`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {channel.action}
                      </motion.button>
                    </div>
                  </div>
                </Card3D>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 lg:mt-24"
        >
          <Card3D intensity={0.3}>
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-8 lg:p-12">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Visit Our Headquarters
                </h3>
                <p className="text-gray-400">
                  Located in the heart of San Francisco's tech district
                </p>
              </div>
              
              {/* Placeholder for map */}
              <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                  <p className="text-gray-400">Interactive Map</p>
                  <p className="text-sm text-gray-500">123 VR Innovation Drive, San Francisco, CA</p>
                </div>
              </div>
            </div>
          </Card3D>
        </motion.div>
      </div>
    </section>
  );
}