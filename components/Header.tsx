
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
<Link href="/" className="flex items-center space-x-3">
  <span className="text-xl sm:text-2xl font-bold text-gray-900 font-['Pacifico']">
    Craftrix Studio
  </span>
</Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-gray-900 transition-colors font-medium">
              Home
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-gray-900 transition-colors font-medium">
              About
            </Link>
            <Link href="/skills" className="text-gray-700 hover:text-gray-900 transition-colors font-medium">
              Skills
            </Link>
            <Link href="/testimonials" className="text-gray-700 hover:text-gray-900 transition-colors font-medium">
              Projects
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-gray-900 transition-colors font-medium">
              Contact
            </Link>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-xl w-6 h-6 flex items-center justify-center`}></i>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-100 pt-4">
            <div className="flex flex-col space-y-3">
              <Link href="/" className="text-gray-700 hover:text-gray-900 transition-colors font-medium">
                Home
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-gray-900 transition-colors font-medium">
                About
              </Link>
              <Link href="/skills" className="text-gray-700 hover:text-gray-900 transition-colors font-medium">
                Skills
              </Link>
              <Link href="/testimonials" className="text-gray-700 hover:text-gray-900 transition-colors font-medium">
                Testimonials
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-gray-900 transition-colors font-medium">
                Contact
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}