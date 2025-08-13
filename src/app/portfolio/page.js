'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function PortfolioPage() {
  const portfolioItems = [
    {
      id: 1,
      title: "Corporate Brand Video",
      category: "Commercial",
      description: "Professional corporate video with dynamic transitions and modern graphics",
      thumbnail: "🎬",
      duration: "2:30",
      tags: ["Corporate", "Branding", "Motion Graphics"]
    },
    {
      id: 2,
      title: "Music Video Production",
      category: "Entertainment",
      description: "High-energy music video with creative editing and visual effects",
      thumbnail: "🎵",
      duration: "3:45",
      tags: ["Music", "VFX", "Color Grading"]
    },
    {
      id: 3,
      title: "Product Launch",
      category: "Marketing",
      description: "Product showcase video with professional lighting and smooth transitions",
      thumbnail: "📱",
      duration: "1:15",
      tags: ["Product", "Marketing", "Clean Edit"]
    },
    {
      id: 4,
      title: "Event Highlights",
      category: "Events",
      description: "Event recap video capturing the best moments with engaging storytelling",
      thumbnail: "🎉",
      duration: "4:20",
      tags: ["Events", "Highlights", "Storytelling"]
    },
    {
      id: 5,
      title: "Educational Content",
      category: "Education",
      description: "Educational video with clear explanations and engaging visuals",
      thumbnail: "📚",
      duration: "8:15",
      tags: ["Education", "Explainer", "Graphics"]
    },
    {
      id: 6,
      title: "Social Media Content",
      category: "Social Media",
      description: "Short-form content optimized for social media platforms",
      thumbnail: "📱",
      duration: "0:45",
      tags: ["Social Media", "Short-form", "Trending"]
    }
  ];

  const categories = ["All", "Commercial", "Entertainment", "Marketing", "Events", "Education", "Social Media"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Our Portfolio
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Explore our latest work and see how we transform raw footage into compelling stories. 
            Each project showcases our commitment to quality and creativity.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category, index) => (
            <button
              key={category}
              className="px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all duration-300"
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white/5 backdrop-blur-sm rounded-xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300 group"
            >
              {/* Thumbnail */}
              <div className="relative h-48 bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                <div className="text-8xl">{item.thumbnail}</div>
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full hover:bg-white/30 transition-all duration-300">
                    ▶ Play Video
                  </button>
                </div>
                <div className="absolute top-4 right-4 bg-black/50 text-white px-2 py-1 rounded text-sm">
                  {item.duration}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-purple-400 text-sm font-medium">{item.category}</span>
                  <span className="text-white/60 text-sm">{item.duration}</span>
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-white/70 text-sm mb-4">{item.description}</p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white/10 rounded-full text-white/80 text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mt-20"
        >
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Create Something Amazing?
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Let's bring your vision to life with professional video editing.
          </p>
          <Link href="/order">
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105">
              Start Your Project
            </button>
          </Link>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-4 gap-8 mt-20"
        >
          {[
            { number: "500+", label: "Projects Completed" },
            { number: "98%", label: "Client Satisfaction" },
            { number: "2-3", label: "Days Delivery" },
            { number: "24/7", label: "Support Available" }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-white/60">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Back to Home */}
        <div className="text-center mt-12">
          <Link href="/" className="text-white/60 hover:text-white transition-colors">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
