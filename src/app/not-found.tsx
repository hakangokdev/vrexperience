'use client';

import { motion } from 'framer-motion';
import { Home, Search, ArrowLeft, Zap } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import ParticleField from '@/components/animations/ParticleField';
import { GradientText } from '@/components/animations/AnimatedText';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden relative flex items-center justify-center">
      {/* Particle Field Background */}
      <ParticleField particleCount={60} />
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      {/* Glitch Effect Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Animated 404 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: 'spring', stiffness: 100 }}
            className="mb-8"
          >
            <div className="relative">
              {/* Main 404 */}
              <motion.h1
                className="text-8xl sm:text-9xl lg:text-[12rem] font-bold leading-none"
                animate={{
                  textShadow: [
                    '0 0 20px #3B82F6',
                    '0 0 40px #8B5CF6',
                    '0 0 20px #3B82F6'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <GradientText gradient="from-blue-400 via-purple-400 to-pink-400" animate={true}>
                  404
                </GradientText>
              </motion.h1>

              {/* Glitch layers */}
              <motion.h1
                className="absolute top-0 left-0 text-8xl sm:text-9xl lg:text-[12rem] font-bold leading-none text-red-500 opacity-0"
                animate={{
                  opacity: [0, 0.7, 0],
                  x: [-2, 2, -2],
                }}
                transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 3 }}
              >
                404
              </motion.h1>
              
              <motion.h1
                className="absolute top-0 left-0 text-8xl sm:text-9xl lg:text-[12rem] font-bold leading-none text-cyan-500 opacity-0"
                animate={{
                  opacity: [0, 0.7, 0],
                  x: [2, -2, 2],
                }}
                transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 3, delay: 0.1 }}
              >
                404
              </motion.h1>
            </div>
          </motion.div>

          {/* Error Message */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mb-8"
          >
            <motion.div
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-red-500/20 to-purple-500/20 backdrop-blur-sm border border-red-500/30 rounded-full px-4 py-2 mb-6"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Zap className="w-4 h-4 text-red-400" />
              <span className="text-sm text-red-300">Reality Glitch Detected</span>
            </motion.div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              <motion.span 
                className="block mb-2"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                <GradientText gradient="from-white to-gray-300">
                  Page Not Found
                </GradientText>
              </motion.span>
              <motion.span 
                className="block"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
              >
                <GradientText gradient="from-red-400 to-purple-400">
                  in This Reality
                </GradientText>
              </motion.span>
            </h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="text-lg sm:text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed"
            >
              It seems you've wandered into an uncharted dimension of our virtual reality. 
              The page you're looking for doesn't exist in this timeline.
            </motion.p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12"
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link href="/">
                <Button size="lg" className="group">
                  <Home className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  Return to Reality
                </Button>
              </Link>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button variant="outline" size="lg" className="group" onClick={() => window.history.back()}>
                <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                Go Back
              </Button>
            </motion.div>
          </motion.div>

          {/* Helpful Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto"
          >
            {[
              { 
                icon: Home, 
                title: 'Home', 
                description: 'Return to our main page',
                href: '/',
                gradient: 'from-blue-500 to-cyan-500'
              },
              { 
                icon: Search, 
                title: 'About Us', 
                description: 'Learn more about VRExperience',
                href: '/about',
                gradient: 'from-purple-500 to-pink-500'
              },
              { 
                icon: Zap, 
                title: 'Contact', 
                description: 'Get help from our team',
                href: '/contact',
                gradient: 'from-green-500 to-emerald-500'
              }
            ].map((link, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.7 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group cursor-pointer"
              >
                <Link href={link.href}>
                  <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-6 group-hover:border-white/30 transition-all duration-300">
                    {/* Gradient Glow */}
                    <motion.div 
                      className={`absolute inset-0 bg-gradient-to-br ${link.gradient} opacity-0 rounded-xl blur-xl transition-all duration-300`}
                      whileHover={{ opacity: 0.15, scale: 1.05 }}
                    />
                    
                    <div className="relative z-10 text-center">
                      <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${link.gradient} shadow-lg mb-4 group-hover:scale-110 transition-transform`}>
                        <link.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2">
                        {link.title}
                      </h3>
                      <p className="text-gray-400 text-sm">
                        {link.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Fun Message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2 }}
            className="mt-16 text-center"
          >
            <p className="text-gray-500 text-sm">
              "In virtual reality, even errors can be beautiful experiences." 
              <span className="block mt-2">— VRExperience Team</span>
            </p>
          </motion.div>
        </div>
      </div>

      {/* Floating Error Codes */}
      <div className="absolute inset-0 pointer-events-none">
        {['404', 'ERROR', 'NULL', 'VOID'].map((text, index) => (
          <motion.div
            key={index}
            className="absolute text-6xl font-bold text-red-500/10"
            style={{
              left: `${20 + index * 20}%`,
              top: `${10 + index * 15}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, -5, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 4 + index,
              repeat: Infinity,
              delay: index * 0.5,
            }}
          >
            {text}
          </motion.div>
        ))}
      </div>
    </main>
  );
}