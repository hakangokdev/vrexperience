'use client';

import { motion } from 'framer-motion';
import { Play, Star, Clock, Users } from 'lucide-react';
import Card3D from '../animations/Card3D';
import { GradientText } from '../animations/AnimatedText';
import Button from '../ui/Button';

const experiences = [
  {
    id: 1,
    title: 'Cosmic Explorer',
    category: 'Gaming',
    description: 'Journey through the galaxy and discover alien worlds in this epic space adventure.',
    image: '/api/placeholder/400/300',
    rating: 4.9,
    duration: '45 min',
    players: '1-4',
    gradient: 'from-blue-500 to-cyan-500',
    featured: true
  },
  {
    id: 2,
    title: 'Ancient Rome VR',
    category: 'Education',
    description: 'Walk through the streets of ancient Rome and witness history come alive.',
    image: '/api/placeholder/400/300',
    rating: 4.8,
    duration: '30 min',
    players: '1',
    gradient: 'from-purple-500 to-pink-500',
    featured: true
  },
  {
    id: 3,
    title: 'Medical Surgery Sim',
    category: 'Training',
    description: 'Practice complex surgical procedures in a risk-free virtual environment.',
    image: '/api/placeholder/400/300',
    rating: 4.7,
    duration: '60 min',
    players: '1',
    gradient: 'from-green-500 to-emerald-500',
    featured: false
  },
  {
    id: 4,
    title: 'Zen Garden',
    category: 'Wellness',
    description: 'Find peace and tranquility in this beautiful virtual meditation space.',
    image: '/api/placeholder/400/300',
    rating: 4.9,
    duration: '20 min',
    players: '1',
    gradient: 'from-red-500 to-rose-500',
    featured: false
  },
  {
    id: 5,
    title: 'Virtual Concert Hall',
    category: 'Entertainment',
    description: 'Experience live concerts from world-renowned artists in stunning VR.',
    image: '/api/placeholder/400/300',
    rating: 4.8,
    duration: '90 min',
    players: '1-100',
    gradient: 'from-yellow-500 to-orange-500',
    featured: true
  },
  {
    id: 6,
    title: 'Social VR Lounge',
    category: 'Social',
    description: 'Meet and interact with people from around the world in virtual spaces.',
    image: '/api/placeholder/400/300',
    rating: 4.6,
    duration: 'Unlimited',
    players: '2-20',
    gradient: 'from-indigo-500 to-blue-500',
    featured: false
  }
];

export default function ExperiencesGrid() {
  const featuredExperiences = experiences.filter(exp => exp.featured);
  const regularExperiences = experiences.filter(exp => !exp.featured);

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Featured Experiences */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-sm border border-yellow-500/30 rounded-full px-4 py-2 mb-6"
            >
              <Star className="w-4 h-4 text-yellow-400" />
              <span className="text-sm text-yellow-300">Featured Experiences</span>
            </motion.div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              <GradientText gradient="from-yellow-400 to-orange-400" animate={true}>
                Most Popular
              </GradientText>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredExperiences.map((experience, index) => (
              <motion.div
                key={experience.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card3D intensity={0.8} className="h-full">
                  <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl overflow-hidden group-hover:border-white/30 transition-all duration-300 h-full">
                    {/* Featured Badge */}
                    <div className="absolute top-4 right-4 z-20">
                      <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                        Featured
                      </div>
                    </div>

                    {/* Image Placeholder */}
                    <div className="relative h-48 bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden">
                      <div className={`absolute inset-0 bg-gradient-to-br ${experience.gradient} opacity-20`} />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Play className="w-12 h-12 text-white/60" />
                      </div>
                      
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className={`text-xs font-medium px-2 py-1 rounded-full bg-gradient-to-r ${experience.gradient} text-white`}>
                          {experience.category}
                        </span>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm text-gray-300">{experience.rating}</span>
                        </div>
                      </div>

                      <h3 className="text-xl font-semibold text-white mb-2">
                        {experience.title}
                      </h3>

                      <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                        {experience.description}
                      </p>

                      <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{experience.duration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="w-3 h-3" />
                          <span>{experience.players}</span>
                        </div>
                      </div>

                      <Button size="sm" className="w-full group">
                        <Play className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                        Start Experience
                      </Button>
                    </div>
                  </div>
                </Card3D>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* All Experiences */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              <GradientText gradient="from-white to-gray-300">
                All Experiences
              </GradientText>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Discover our complete collection of VR experiences across all categories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularExperiences.map((experience, index) => (
              <motion.div
                key={experience.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card3D intensity={0.6} className="h-full">
                  <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden group-hover:border-white/20 transition-all duration-300 h-full">
                    {/* Image Placeholder */}
                    <div className="relative h-40 bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden">
                      <div className={`absolute inset-0 bg-gradient-to-br ${experience.gradient} opacity-20`} />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Play className="w-8 h-8 text-white/60" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className={`text-xs font-medium px-2 py-1 rounded-full bg-gradient-to-r ${experience.gradient} text-white`}>
                          {experience.category}
                        </span>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm text-gray-300">{experience.rating}</span>
                        </div>
                      </div>

                      <h3 className="text-lg font-semibold text-white mb-2">
                        {experience.title}
                      </h3>

                      <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                        {experience.description}
                      </p>

                      <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{experience.duration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="w-3 h-3" />
                          <span>{experience.players}</span>
                        </div>
                      </div>

                      <Button variant="outline" size="sm" className="w-full">
                        Try Now
                      </Button>
                    </div>
                  </div>
                </Card3D>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Load More */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Button size="lg" variant="outline">
            Load More Experiences
          </Button>
        </motion.div>
      </div>
    </section>
  );
}