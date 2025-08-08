'use client';

import { motion } from 'framer-motion';
import { Users, Linkedin, Twitter, Github } from 'lucide-react';
import Card3D from '../animations/Card3D';
import { GradientText } from '../animations/AnimatedText';

const teamMembers = [
  {
    name: 'Alex Chen',
    role: 'CEO & Co-Founder',
    bio: 'Visionary leader with 15+ years in VR technology. Former VP at Meta Reality Labs.',
    image: '/api/placeholder/300/300',
    gradient: 'from-blue-500 to-cyan-500',
    social: {
      linkedin: '#',
      twitter: '#',
      github: '#'
    }
  },
  {
    name: 'Sarah Rodriguez',
    role: 'CTO & Co-Founder',
    bio: 'Technical genius behind our VR engine. PhD in Computer Graphics from Stanford.',
    image: '/api/placeholder/300/300',
    gradient: 'from-purple-500 to-pink-500',
    social: {
      linkedin: '#',
      twitter: '#',
      github: '#'
    }
  },
  {
    name: 'Marcus Johnson',
    role: 'Head of Design',
    bio: 'Award-winning UX designer specializing in immersive experiences and spatial interfaces.',
    image: '/api/placeholder/300/300',
    gradient: 'from-green-500 to-emerald-500',
    social: {
      linkedin: '#',
      twitter: '#',
      github: '#'
    }
  },
  {
    name: 'Dr. Emily Watson',
    role: 'Head of Research',
    bio: 'Leading researcher in VR psychology and human-computer interaction. MIT alumna.',
    image: '/api/placeholder/300/300',
    gradient: 'from-yellow-500 to-orange-500',
    social: {
      linkedin: '#',
      twitter: '#',
      github: '#'
    }
  },
  {
    name: 'David Kim',
    role: 'VP of Engineering',
    bio: 'Scalability expert who built systems serving millions of concurrent VR users.',
    image: '/api/placeholder/300/300',
    gradient: 'from-red-500 to-rose-500',
    social: {
      linkedin: '#',
      twitter: '#',
      github: '#'
    }
  },
  {
    name: 'Lisa Thompson',
    role: 'Head of Community',
    bio: 'Community builder who grew our user base from 1K to 10M+ passionate VR enthusiasts.',
    image: '/api/placeholder/300/300',
    gradient: 'from-indigo-500 to-blue-500',
    social: {
      linkedin: '#',
      twitter: '#',
      github: '#'
    }
  }
];

export default function AboutTeam() {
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
            <Users className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-300">Meet Our Team</span>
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
                The Minds Behind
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
                VRExperience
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
            Our diverse team of innovators, designers, and engineers are united by a shared passion 
            for pushing the boundaries of virtual reality technology.
          </motion.p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {teamMembers.map((member, index) => (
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
              className="group"
            >
              <Card3D intensity={0.8} className="h-full">
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl overflow-hidden group-hover:border-white/30 transition-all duration-300 h-full">
                  {/* Gradient Glow */}
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-br ${member.gradient} opacity-0 rounded-2xl blur-xl transition-all duration-300`}
                    whileHover={{ opacity: 0.1, scale: 1.05 }}
                  />
                  
                  <div className="relative z-10 p-8 text-center h-full flex flex-col">
                    {/* Avatar */}
                    <motion.div 
                      className="mb-6"
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <div className={`w-24 h-24 mx-auto rounded-full bg-gradient-to-br ${member.gradient} p-1 shadow-lg`}>
                        <div className="w-full h-full bg-gray-800 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </div>
                      </div>
                    </motion.div>

                    {/* Name & Role */}
                    <h3 className="text-xl font-semibold text-white mb-2">
                      <GradientText gradient={member.gradient}>
                        {member.name}
                      </GradientText>
                    </h3>
                    
                    <div className={`text-sm font-medium bg-gradient-to-r ${member.gradient} bg-clip-text text-transparent mb-4`}>
                      {member.role}
                    </div>
                    
                    {/* Bio */}
                    <p className="text-gray-400 text-sm leading-relaxed flex-grow mb-6">
                      {member.bio}
                    </p>

                    {/* Social Links */}
                    <div className="flex items-center justify-center space-x-4">
                      {[
                        { icon: Linkedin, href: member.social.linkedin },
                        { icon: Twitter, href: member.social.twitter },
                        { icon: Github, href: member.social.github }
                      ].map((social, socialIndex) => (
                        <motion.a
                          key={socialIndex}
                          href={social.href}
                          className="w-10 h-10 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 transition-all duration-200"
                          whileHover={{ scale: 1.1, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <social.icon className="w-4 h-4" />
                        </motion.a>
                      ))}
                    </div>
                  </div>
                </div>
              </Card3D>
            </motion.div>
          ))}
        </div>

        {/* Join Team CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16 lg:mt-24"
        >
          <div className="bg-gradient-to-r from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-white mb-4">
              Want to Join Our Team?
            </h3>
            <p className="text-gray-400 mb-6">
              We're always looking for talented individuals who share our passion for VR innovation. 
              Check out our open positions and become part of the VRExperience family.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                View Open Positions
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-8 py-4 border-2 border-blue-500 text-blue-500 font-medium rounded-lg hover:bg-blue-500 hover:text-white transition-all duration-200"
              >
                Learn About Culture
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}