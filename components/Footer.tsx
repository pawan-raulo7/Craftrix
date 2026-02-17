'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              <span className="font-['Pacifico']">Craftrix Studio</span>
            </h3>
            <p className="text-gray-600 max-w-md leading-relaxed">
              A creative freelancers collective delivering exceptional digital experiences through minimalist design and innovative solutions.
            </p>
          </div>
          
          <div>
            <h4 className="text-gray-900 font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col space-y-2">
              <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
                Home
              </Link>
              <Link href="/about" className="text-gray-600 hover:text-gray-900 transition-colors">
                About
              </Link>
              <Link href="/testimonials" className="text-gray-600 hover:text-gray-900 transition-colors">
                Projects
              </Link>
              <Link href="/contact" className="text-gray-600 hover:text-gray-900 transition-colors">
                Contact
              </Link>
              <Link href="/skills" className="text-gray-600 hover:text-gray-900 transition-colors">
                Skills
              </Link>
            </div>
          </div>
          
          <div>
            <img src="/images/1.png" alt="" className="w-42 h-42 object-cover rounded-full"/>
            <div className="flex space-x-4">

            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-12 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © 2025 Craftrix Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}