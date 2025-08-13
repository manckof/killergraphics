'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function AboutPage() {
  const processSteps = [
    {
      step: 1,
      title: "Upload & Brief",
      description: "Upload your footage and provide detailed project requirements",
      icon: "📤"
    },
    {
      step: 2,
      title: "Review & Quote",
      description: "We review your content and provide a detailed quote",
      icon: "📋"
    },
    {
      step: 3,
      title: "Professional Editing",
      description: "Our expert editors work on your project with precision",
      icon: "🎬"
    },
    {
      step: 4,
      title: "Review & Revisions",
      description: "You review the first cut and request any changes",
      icon: "👁️"
    },
    {
      step: 5,
      title: "Final Delivery",
      description: "Receive your professionally edited video in high quality",
      icon: "✅"
    }
  ];

  const teamMembers = [
    {
      name: "Alex Johnson",
      role: "Lead Video Editor",
      experience: "8+ years",
      specialties: ["Motion Graphics", "Color Grading", "VFX"]
    },
    {
      name: "Sarah Chen",
      role: "Senior Editor",
      experience: "6+ years",
      specialties: ["Documentary", "Commercial", "Music Videos"]
    },
    {
      name: "Mike Rodriguez",
      role: "Creative Director",
      experience: "10+ years",
      specialties: ["Storytelling", "Branding", "Animation"]
    }
  ];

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
            About KillerGraphics
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            We're a passionate team of video editing professionals dedicated to transforming your vision into stunning visual content.
          </p>
        </motion.div>

        {/* Mission Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10 mb-16"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">Our Mission</h2>
              <p className="text-white/80 text-lg mb-6">
                To provide professional video editing services that help businesses, creators, and individuals 
                tell their stories with impact. We believe every project deserves the highest quality treatment.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span className="text-white/80">Professional quality guaranteed</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span className="text-white/80">Fast turnaround times</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span className="text-white/80">Personalized service</span>
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-8xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold text-white mb-2">Quality First</h3>
              <p className="text-white/60">Every project gets our full attention</p>
            </div>
          </div>
        </motion.div>

        {/* Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-12">Our Process</h2>
          <div className="grid md:grid-cols-5 gap-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
                className="text-center"
              >
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 h-full">
                  <div className="text-4xl mb-4">{step.icon}</div>
                  <div className="text-2xl font-bold text-purple-400 mb-2">{step.step}</div>
                  <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-white/70 text-sm">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-12">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 + index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 text-center"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-xl font-semibold text-white mb-1">{member.name}</h3>
                <p className="text-purple-400 mb-2">{member.role}</p>
                <p className="text-white/60 text-sm mb-4">{member.experience} experience</p>
                <div className="space-y-2">
                  {member.specialties.map((specialty) => (
                    <span
                      key={specialty}
                      className="inline-block px-3 py-1 bg-white/10 rounded-full text-white/80 text-xs mr-2 mb-2"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10 mb-16"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-12">Our Numbers</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "500+", label: "Projects Completed" },
              { number: "98%", label: "Client Satisfaction" },
              { number: "24/7", label: "Support Available" },
              { number: "3", label: "Days Average Delivery" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-white/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Work Together?
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Let's create something amazing with your next video project.
          </p>
          <Link href="/order">
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105">
              Start Your Project
            </button>
          </Link>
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
