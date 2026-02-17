
'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Chatbot from '@/components/Chatbot';

export default function Skills() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-6 py-20 lg:py-24">
          <div className="text-center mb-16">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Our Skills & 
              <span className="block text-gray-700">Expertise</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We master the latest technologies and design tools to deliver cutting-edge solutions that exceed expectations and drive business growth.
            </p>
          </div>
        </div>
      </section>
      {/* Technologies Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Technologies We Master</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We stay current with the latest tools and frameworks to deliver modern, efficient solutions.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
                <i className="ri-reactjs-line text-2xl text-blue-500 w-8 h-8 flex items-center justify-center"></i>
              </div>
              <span className="text-sm font-medium text-gray-700">React</span>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
                <i className="ri-vuejs-line text-2xl text-green-500 w-8 h-8 flex items-center justify-center"></i>
              </div>
              <span className="text-sm font-medium text-gray-700">Vue.js</span>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
                <i className="ri-nodejs-line text-2xl text-green-600 w-8 h-8 flex items-center justify-center"></i>
              </div>
              <span className="text-sm font-medium text-gray-700">Node.js</span>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
                <i className="ri-database-2-line text-2xl text-orange-500 w-8 h-8 flex items-center justify-center"></i>
              </div>
              <span className="text-sm font-medium text-gray-700">MongoDB</span>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
                <i className="ri-github-fill text-2xl text-gray-800 w-8 h-8 flex items-center justify-center"></i>
              </div>
              <span className="text-sm font-medium text-gray-700">GitHub</span>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
                <i className="ri-code-s-slash-line text-2xl text-red-500 w-8 h-8 flex items-center justify-center"></i>
              </div>
              <span className="text-sm font-medium text-gray-700">TypeScript</span>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
                <i className="ri-flutter-line text-2xl text-blue-400 w-8 h-8 flex items-center justify-center"></i>
              </div>
              <span className="text-sm font-medium text-gray-700">Flutter</span>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
                <i className="ri-tailwind-css-line text-2xl text-teal-500 w-8 h-8 flex items-center justify-center"></i>
              </div>
              <span className="text-sm font-medium text-gray-700">Tailwind</span>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
                <i className="ri-html5-line text-2xl text-orange-600 w-8 h-8 flex items-center justify-center"></i>
              </div>
              <span className="text-sm font-medium text-gray-700">HTML5</span>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
                <i className="ri-css3-line text-2xl text-blue-600 w-8 h-8 flex items-center justify-center"></i>
              </div>
              <span className="text-sm font-medium text-gray-700">CSS3</span>
            </div>

            <div className="text-center group">
  <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
    <img src="/images/figma.png"  className="w-8 h-8" />
  </div>
  <span className="text-sm font-medium text-gray-700">Figma</span>
</div>
<div className="text-center group">
  <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
    <img src="/images/python.png"  className="w-8 h-8" />
  </div>
  <span className="text-sm font-medium text-gray-700">Python</span>
</div>
<div className="text-center group">
  <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
    <img src="/images/postgre.png"  className="w-8 h-8" />
  </div>
  <span className="text-sm font-medium text-gray-700">PostgreSQL</span>
</div>
<div className="text-center group">
  <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
    <img src="/images/Express.png"  className="w-8 h-8" />
  </div>
  <span className="text-sm font-medium text-gray-700">Express.js</span>
</div>
<div className="text-center group">
  <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
    <img src="/images/git.png"  className="w-8 h-8" />
  </div>
  <span className="text-sm font-medium text-gray-700">Git</span>
</div>
<div className="text-center group">
  <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
    <img src="/images/java.png"  className="w-8 h-8" />
  </div>
  <span className="text-sm font-medium text-gray-700">Java</span>
</div>
<div className="text-center group">
  <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
    <img src="/images/Ci.png"  className="w-8 h-8" />
  </div>
  <span className="text-sm font-medium text-gray-700">CI/CD pipeline</span>
</div>
<div className="text-center group">
  <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
    <img src="/images/Vite.png"  className="w-8 h-8" />
  </div>
  <span className="text-sm font-medium text-gray-700">Vite</span>
</div>
<div className="text-center group">
  <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
    <img src="/images/php.png"  className="w-8 h-8" />
  </div>
  <span className="text-sm font-medium text-gray-700">PHP</span>
</div>
<div className="text-center group">
  <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
    <img src="/images/Studio.png"  className="w-8 h-8" />
  </div>
  <span className="text-sm font-medium text-gray-700">Android Studio</span>
</div>
<div className="text-center group">
  <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
    <img src="/images/machine-learning.png"  className="w-8 h-8" />
  </div>
  <span className="text-sm font-medium text-gray-700">Machine Learning</span>
</div>
<div className="text-center group">
  <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
    <img src="/images/SQL.png"  className="w-8 h-8" />
  </div>
  <span className="text-sm font-medium text-gray-700">MySQL</span>
</div>
<div className="text-center group">
  <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
    <img src="/images/C.png"  className="w-8 h-8" />
  </div>
  <span className="text-sm font-medium text-gray-700">C panel</span>
</div>
          </div>
        </div>
      </section>

      {/* Expertise Areas */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Areas of Expertise</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-2xl">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-smartphone-line text-white w-6 h-6 flex items-center justify-center"></i>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Android Development</h4>
              <p className="text-gray-600">
                Creating responsive experiences that work seamlessly across all devices and screen sizes.
              </p>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-2xl">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-search-eye-line text-white w-6 h-6 flex items-center justify-center"></i>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-4">SEO Optimization</h4>
              <p className="text-gray-600">
                Building websites with clean code and best practices for maximum search engine visibility.
              </p>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-2xl">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-speed-line text-white w-6 h-6 flex items-center justify-center"></i>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Performance</h4>
              <p className="text-gray-600">
                Optimizing for fast loading times and smooth user experiences through efficient code.
              </p>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-2xl">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-shield-check-line text-white w-6 h-6 flex items-center justify-center"></i>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Security</h4>
              <p className="text-gray-600">
                Implementing robust security measures to protect your data and user information.
              </p>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-2xl">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-group-line text-white w-6 h-6 flex items-center justify-center"></i>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Web-Solutions</h4>
              <p className="text-gray-600">
                Designing inclusive web experiences that ensure equal access for users of all abilities.
              </p>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-2xl">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                <i className="ri-tools-line text-white w-6 h-6 flex items-center justify-center"></i>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Maintenance</h4>
              <p className="text-gray-600">
                Providing ongoing support, updates, and maintenance to keep your projects running smoothly.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <Chatbot />
    </div>
  );
}