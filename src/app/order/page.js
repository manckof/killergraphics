'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { api, apiCall } from '@/lib/api';

export default function OrderPage() {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    description: '',
    deliveryDate: '',
    specialInstructions: ''
  });

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      setIsUploading(true);
      setUploadProgress(0);
      
      try {
        // Simulate progress for better UX
        const progressInterval = setInterval(() => {
          setUploadProgress(prev => {
            if (prev >= 90) {
              clearInterval(progressInterval);
              return 90;
            }
            return prev + 10;
          });
        }, 200);

        // Upload file to backend
        const result = await apiCall(api.uploadFile, file);
        
        clearInterval(progressInterval);
        setUploadProgress(100);
        
        setTimeout(() => {
          setIsUploading(false);
          setUploadedFile(file);
        }, 500);
        
      } catch (error) {
        setIsUploading(false);
        setUploadProgress(0);
        alert('Upload failed: ' + error.message);
      }
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!uploadedFile) {
      alert('Please upload a file first');
      return;
    }

    try {
      const orderData = {
        ...formData,
        projectType: 'Video Editing', // You can make this dynamic
        fileUrl: uploadedFile.name, // In real app, this would be the uploaded file URL
        fileSize: (uploadedFile.size / (1024 * 1024)).toFixed(2) + ' MB',
        price: 199 // You can make this dynamic based on project type
      };

      const result = await apiCall(api.createOrder, orderData);
      
      alert('Order submitted successfully! Order ID: ' + result.order._id);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        description: '',
        deliveryDate: '',
        specialInstructions: ''
      });
      setUploadedFile(null);
      
    } catch (error) {
      alert('Failed to submit order: ' + error.message);
    }
  };

  const supportedFormats = [
    'MP4', 'MOV', 'AVI', 'WMV', 'MKV', 'MPEG', 'WEBM', 'FLV', 'M4V',
    'JPG', 'PNG', 'GIF', 'SVG', 'BMP', 'WEBP', 'TIFF',
    'MP3', 'WAV', 'AAC', 'M4A', 'FLAC', 'AIFF', 'OGG', 'WMA', 'AC3'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Start Your Video Editing Order
          </h1>
          <p className="text-xl text-white/80">
            Upload your footage and tell us your vision. We'll create something amazing.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* File Upload Section */}
            <div>
              <h2 className="text-2xl font-semibold text-white mb-4">Upload Your Video</h2>
              
              <div className="border-2 border-dashed border-white/30 rounded-lg p-8 text-center hover:border-white/50 transition-colors">
                <input
                  type="file"
                  id="video-upload"
                  accept="video/*,image/*,audio/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  disabled={isUploading}
                />
                <label htmlFor="video-upload" className="cursor-pointer">
                  <div className="text-6xl mb-4">📁</div>
                  <p className="text-white text-lg mb-2">
                    {uploadedFile ? uploadedFile.name : 'Click to upload or drag and drop'}
                  </p>
                  <p className="text-white/60 text-sm">
                    Supported formats: {supportedFormats.join(', ')}
                  </p>
                  <p className="text-white/60 text-sm mt-2">
                    Maximum file size: 2GB
                  </p>
                </label>
              </div>

              {/* Upload Progress */}
              {isUploading && (
                <div className="mt-4">
                  <div className="bg-white/10 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    ></div>
                  </div>
                  <p className="text-white/60 text-sm mt-2">Uploading... {uploadProgress}%</p>
                </div>
              )}

              {uploadedFile && !isUploading && (
                <div className="mt-4 p-4 bg-green-500/20 border border-green-500/30 rounded-lg">
                  <p className="text-green-400">✅ File uploaded successfully!</p>
                </div>
              )}
            </div>

            {/* Order Details */}
            <div>
              <h2 className="text-2xl font-semibold text-white mb-4">Order Details</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/80 mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-purple-500"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="block text-white/80 mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-purple-500"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-white/80 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-purple-500"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div>
                  <label className="block text-white/80 mb-2">Desired Delivery Date</label>
                  <input
                    type="date"
                    name="deliveryDate"
                    value={formData.deliveryDate}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-white/80 mb-2">Project Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-purple-500"
                  placeholder="Describe your project, style preferences, target audience, and any specific requirements..."
                />
              </div>

              <div className="mt-6">
                <label className="block text-white/80 mb-2">Special Instructions</label>
                <textarea
                  name="specialInstructions"
                  value={formData.specialInstructions}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-purple-500"
                  placeholder="Any additional notes, references, or specific editing requests..."
                />
              </div>
            </div>

            {/* Pricing Information */}
            <div className="bg-white/5 rounded-lg p-6 border border-white/10">
              <h3 className="text-xl font-semibold text-white mb-4">Pricing & Delivery</h3>
              <div className="grid md:grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-white/5 rounded-lg">
                  <div className="text-2xl font-bold text-white">$99</div>
                  <div className="text-white/60 text-sm">Basic Edit</div>
                </div>
                <div className="p-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg border border-purple-500/30">
                  <div className="text-2xl font-bold text-white">$199</div>
                  <div className="text-white/60 text-sm">Premium Edit</div>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <div className="text-2xl font-bold text-white">$299</div>
                  <div className="text-white/60 text-sm">Custom Package</div>
                </div>
              </div>
              <p className="text-white/60 text-sm mt-4 text-center">
                💡 Delivery within 2-3 business days • Free revisions included
              </p>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                disabled={!uploadedFile || isUploading}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105"
              >
                {isUploading ? 'Uploading...' : 'Proceed to Payment'}
              </button>
            </div>
          </form>
        </motion.div>

        {/* Back to Home */}
        <div className="text-center mt-8">
          <Link href="/" className="text-white/60 hover:text-white transition-colors">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
