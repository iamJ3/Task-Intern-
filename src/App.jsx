import React, { useState, useEffect } from 'react';
import { Heart, Mail, User, MessageCircle, RefreshCw, Sparkles } from 'lucide-react';

export default function CancerAwarenessApp() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [quote, setQuote] = useState({ text: '', author: '' });
  const [isLoading, setIsLoading] = useState(false);

  // Fetch motivational quote
  const fetchQuote = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('https://type.fit/api/quotes');
      const data = await response.json();
      const randomQuote = data[Math.floor(Math.random() * data.length)];
      setQuote({
        text: randomQuote.text,
        author: randomQuote.author?.replace(', type.fit', '') || 'Unknown'
      });
    } catch (error) {
      setQuote({
        text: 'Hope is the only thing stronger than fear.',
        author: 'Suzanne Collins'
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Auto-refresh quote every 10 seconds
  useEffect(() => {
    fetchQuote();
    const interval = setInterval(fetchQuote, 10000);
    return () => clearInterval(interval);
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    if (formData.name && formData.email && formData.message) {
      alert('Message sent successfully! Thank you for reaching out. 💜');
      setFormData({ name: '', email: '', message: '' });
    } else {
      alert('Please fill in all fields.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Header/Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-8 h-8 text-pink-500 fill-pink-500" />
              <span className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Hope & Healing
              </span>
            </div>
            <div className="flex gap-6 text-gray-700 font-medium">
              <a href="#home" className="hover:text-pink-600 transition-colors">Home</a>
              <a href="#contact" className="hover:text-pink-600 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero/Landing Section */}
      <section id="home" className="relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-pink-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-200/30 rounded-full blur-3xl"></div>

        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-100 rounded-full">
                <Sparkles className="w-4 h-4 text-pink-600" />
                <span className="text-sm font-semibold text-pink-700">Together We Are Stronger</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Every Story Matters
                </span>
              </h1>
              
              <p className="text-xl text-gray-700 leading-relaxed">
                Cancer doesn't define you. Your courage, strength, and hope do. Whether you're a 
                survivor, fighter, caregiver, or supporter, you are part of a community that believes 
                in the power of healing, love, and resilience.
              </p>
              
              <p className="text-lg text-gray-600">
                Together, we raise awareness, share stories, and support one another through every step 
                of the journey. You are never alone. 💜
              </p>
              
              <div className="flex gap-4 pt-4">
                <a 
                  href="#contact" 
                  className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  Get In Touch
                </a>
                <button className="px-8 py-4 bg-white border-2 border-pink-500 text-pink-600 font-semibold rounded-2xl hover:bg-pink-50 transition-all duration-300">
                  Learn More
                </button>
              </div>
            </div>

            {/* Banner Image */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-pink-400 to-purple-400 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
              <img
                src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=800&h=600&fit=crop"
                alt="Support and hope"
                className="relative rounded-3xl shadow-2xl w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/30 to-transparent rounded-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Motivational Quote Section */}
      <section className="py-16 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-12">
            <div className="flex justify-center mb-6">
              <Heart className="w-12 h-12 text-pink-500 fill-pink-500 animate-pulse" />
            </div>
            
            {isLoading ? (
              <div className="flex justify-center items-center py-8">
                <RefreshCw className="w-8 h-8 text-purple-500 animate-spin" />
              </div>
            ) : (
              <div className="space-y-6">
                <p className="text-2xl md:text-3xl font-serif italic text-gray-800 leading-relaxed">
                  "{quote.text}"
                </p>
                <p className="text-lg font-semibold text-purple-600">
                  — {quote.author}
                </p>
              </div>
            )}
            
            <button
              onClick={fetchQuote}
              disabled={isLoading}
              className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
              Next Quote
            </button>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              We're Here For You
            </h2>
            <p className="text-xl text-gray-600">
              Share your story, ask questions, or simply reach out. Every message matters.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100">
            <div className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                  <User className="w-5 h-5 text-pink-500" />
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none transition-colors duration-300 text-gray-800"
                  required
                />
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                  <Mail className="w-5 h-5 text-purple-500" />
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors duration-300 text-gray-800"
                  required
                />
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                  <MessageCircle className="w-5 h-5 text-blue-500" />
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share your thoughts, questions, or story..."
                  rows="6"
                  className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors duration-300 resize-none text-gray-800"
                  required
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                className="w-full py-4 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="flex justify-center items-center gap-2 mb-4">
            <Heart className="w-6 h-6 text-pink-500 fill-pink-500" />
            <span className="text-2xl font-bold">Hope & Healing</span>
          </div>
          <p className="text-gray-400 mb-4">
            Supporting the cancer community with love, hope, and awareness.
          </p>
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Cancer Awareness & Support. Made by Jatin
          </p>
        </div>
      </footer>
    </div>
  );
}