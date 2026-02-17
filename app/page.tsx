
'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Chatbot from '@/components/Chatbot';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-6 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Minimal Design,
                  <span className="block text-gray-700">Maximum Impact</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                  We are Craftrix Studio – a collective of talented freelancers crafting digital experiences that prioritize simplicity, elegance, and user-centered design.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/about" className="bg-gray-900 text-white px-8 py-4 rounded-lg hover:bg-gray-800 transition-colors font-medium text-center whitespace-nowrap cursor-pointer">
                  Learn More About Us
                </Link>
                <Link href="/contact" className="border border-gray-300 text-gray-700 px-8 py-4 rounded-lg hover:border-gray-400 hover:text-gray-900 transition-colors font-medium text-center whitespace-nowrap cursor-pointer">
                  Start a Project
                </Link>
              </div>
            </div>
            <div className="lg:pl-12">
              <div className="relative">
                <img 
                  src="https://readdy.ai/api/search-image?query=Modern%20minimalist%20workspace%20with%20clean%20desk%20setup%2C%20laptop%2C%20plants%2C%20and%20natural%20lighting%20showcasing%20creative%20professional%20environment%20with%20white%20and%20gray%20aesthetic%2C%20simple%20and%20elegant%20design%20studio%20atmosphere&width=600&height=500&seq=hero1&orientation=landscape"
                  alt="Craftrix Studio Workspace"
                  className="w-full h-auto rounded-2xl shadow-xl object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">What We Do</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our expertise spans across multiple disciplines, delivering comprehensive solutions for modern digital challenges.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-2xl hover:shadow-lg transition-shadow cursor-pointer">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-palette-line text-white w-6 h-6 flex items-center justify-center"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">UI/UX Design</h3>
              <p className="text-gray-600 leading-relaxed">
                Creating intuitive and visually stunning interfaces that prioritize user experience and accessibility.
              </p>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-2xl hover:shadow-lg transition-shadow cursor-pointer">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-code-line text-white w-6 h-6 flex items-center justify-center"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Web Development</h3>
              <p className="text-gray-600 leading-relaxed">
                Building fast, responsive, and scalable web applications using modern technologies and best practices.
              </p>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-2xl hover:shadow-lg transition-shadow cursor-pointer">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-lightbulb-line text-white w-6 h-6 flex items-center justify-center"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Machine Learning</h3>
              <p className="text-gray-600 leading-relaxed">
                Developing smart machine learning tools that support your mission and drive engagement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We believe in a structured approach that ensures clarity, efficiency, and exceptional results.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Discovery</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Understanding your vision, goals, and requirements through detailed consultation.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Strategy</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Developing a comprehensive plan that aligns with your objectives and market needs.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Design</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Creating beautiful, functional designs that embody minimalist principles.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold text-xl">4</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Delivery</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Implementing and launching your project with ongoing support and optimization.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            Let's collaborate to bring your vision to life with our minimalist approach and creative expertise.
          </p>
          <Link href="/contact" className="bg-gray-900 text-white px-10 py-4 rounded-lg hover:bg-gray-800 transition-colors font-medium text-lg whitespace-nowrap cursor-pointer inline-block">
            Get In Touch
          </Link>
        </div>
      </section>

      <Footer />
      <Chatbot />
    </div>
  );
}