'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function About() {


  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-8 leading-tight">
              About Craftrix Studio
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-12">
              We are a collective of passionate freelancers united by our commitment to minimalist design and exceptional craftsmanship. Our diverse expertise comes together to create digital experiences that are both beautiful and functional.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Mission</h2>
              <div className="space-y-6">
                <p className="text-lg text-gray-600 leading-relaxed">
                  At Craftrix Studio, we believe that great design is invisible – it seamlessly guides users toward their goals without unnecessary complexity or distraction.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Our mission is to help businesses and individuals communicate their message through clean, purposeful design that prioritizes user experience above all else.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  We embrace the philosophy that less is more, focusing on essential elements that truly matter and eliminating everything that doesn't serve a clear purpose.
                </p>
              </div>
            </div>
            <div>
              <img
                src="https://readdy.ai/api/search-image?query=Team%20collaboration%20workspace%20with%20minimalist%20design%2C%20clean%20modern%20office%20environment%2C%20creative%20professionals%20working%20together%2C%20white%20and%20neutral%20colors%2C%20natural%20lighting%2C%20productive%20atmosphere&width=600&height=500&seq=mission1&orientation=landscape"
                alt="Our Mission"
                className="w-full h-auto rounded-2xl shadow-lg object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}


      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              These core principles guide every decision we make and every project we deliver.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-focus-line text-white w-8 h-8 flex items-center justify-center"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Simplicity</h3>
              <p className="text-gray-600 leading-relaxed">
                We strip away the unnecessary to focus on what truly matters, creating solutions that are elegant and effective.
              </p>
            </div>

            <div className="text-center p-8">
              <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-user-heart-line text-white w-8 h-8 flex items-center justify-center"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">User-Centered</h3>
              <p className="text-gray-600 leading-relaxed">
                Every design decision is made with the end user in mind, ensuring accessibility and intuitive experiences.
              </p>
            </div>

            <div className="text-center p-8">
              <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-award-line text-white w-8 h-8 flex items-center justify-center"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Excellence</h3>
              <p className="text-gray-600 leading-relaxed">
                We maintain the highest standards in everything we do, from initial concept to final delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}