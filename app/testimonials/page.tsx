'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useState } from 'react';

export default function Projects() {
  const [activeProject, setActiveProject] = useState(0);

  const projects = [
    {
      title: "E-Commerce Platform",
      category: "Web Design & Development",
      client: "",
      year: "2024",
      description: "Complete e-commerce platform focusing on user experience and conversion optimization. Implemented modern design principles with clean navigation and streamlined checkout process.",
      technologies: ["React", "Node.js", "Tailwind CSS", "Stripe"],
      image: "/images/Asho.png",
      liveDemo: "https://www.ashofy.com/"
    },
    {
      title: "Finserv",
      category: "Web development",
      client: "",
      year: "2024",
      description: "Built a dynamic financial dashboard enabling insightful data visualization, user-friendly navigation, and device-responsive design for real-time decision-making.",
      technologies: ["Figma", "React", "Chart.js", "TypeScript"],
      image: "/images/Fin.png",
      liveDemo: "https://vsp-finsserv.web.app/"
    },
    {
      title: "Clothing Brand",
      category: "Brand Identity & Web",
      client: "",
      year: "2023",
      description: "Complete brand identity refresh with new website design. Created a cohesive brand experience that reflects company values and connects with target audience.",
      technologies: ["WordPress", "Custom CSS", "Adobe Creative Suite"],
      image: "/images/Cloth.png",
      liveDemo: "https://easyshops.vercel.app/"
    },
    {
      title: "Project Provider",
      category: "Student Project",
      client: "",
      year: "2024",
      description: "Created an intuitive UI for a student project platform that simplifies project discovery, application tracking, and engagement.",
      technologies: ["Figma", "Prototyping", "iOS Guidelines"],
      image: "/images/Project.png",
      liveDemo: "http://tyforge.in/"
    },
    {
      title: "Event Page",
      category: "Event Registration",
      client: "",
      year: "2023",
      description: "Crafted a cohesive brand identity and responsive web interface for an event registration page, ensuring a seamless and trustworthy user experience.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Adobe Illustrator"],
      image: "/images/Event.png",
      liveDemo: "https://pctekoshish2.netlify.app/"
    },
    {
      title: "Chatbot",
      category: "Machine Learning",
      client: "",
      year: "2024",
      description: "Built a machine learning-based chatbot with NLP capabilities, real-time response generation, and adaptive conversation flow within an intuitive interface.",
      technologies: ["Next.js", "MongoDB", "Tailwind CSS", "MapBox"],
      image: "/images/Gemini.png",
      liveDemo: "https://gemini-omega-flax.vercel.app/"
    }
  ];

  const nextProject = () => {
    setActiveProject((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setActiveProject((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-8 leading-tight">
              Our Featured Projects
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Explore our portfolio of carefully crafted digital experiences. Each project represents our commitment to minimalist design, exceptional functionality, and client success.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Project */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                  {projects[activeProject].category} • {projects[activeProject].year}
                </div>
                <h2 className="text-4xl font-bold text-gray-900 leading-tight">
                  {projects[activeProject].title}
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {projects[activeProject].description}
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  {projects[activeProject].technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <button
                  onClick={prevProject}
                  className="w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors flex items-center justify-center cursor-pointer"
                >
                  <i className="ri-arrow-left-line w-5 h-5 flex items-center justify-center text-gray-700"></i>
                </button>

                <div className="flex space-x-2">
                  {projects.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveProject(index)}
                      className={`w-3 h-3 rounded-full transition-colors cursor-pointer ${
                        index === activeProject ? 'bg-gray-900' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={nextProject}
                  className="w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors flex items-center justify-center cursor-pointer"
                >
                  <i className="ri-arrow-right-line w-5 h-5 flex items-center justify-center text-gray-700"></i>
                </button>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 lg:p-12">
              <div className="rounded-xl overflow-hidden shadow-lg">
                <a
                  href={projects[activeProject].liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={projects[activeProject].image}
                    alt={projects[activeProject].title}
                    className="w-full h-full object-cover object-top"
                  />
                </a>
              </div>
              <div className="mt-6 text-center">
                <a
                  href={projects[activeProject].liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 text-sm font-medium hover:underline"
                >
                  Live Demo →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Projects Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Complete Project Portfolio</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From web design to mobile applications, explore our diverse range of successful projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="aspect-video bg-gray-100">
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </a>
                </div>
                <div className="p-6 space-y-4">
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      {project.category}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {project.description.substring(0, 120)}...
                    </p>

                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-sm text-blue-600 hover:underline font-medium"
                    >
                      Live Demo →
                    </a>
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900">{project.client}</p>
                    <span className="text-sm text-gray-500">{project.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-gray-900">25+</div>
              <div className="text-gray-600 font-medium">Projects Completed</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-gray-900">6</div>
              <div className="text-gray-600 font-medium">Design Categories</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-gray-900">100%</div>
              <div className="text-gray-600 font-medium">On-Time Delivery</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-gray-900">2+</div>
              <div className="text-gray-600 font-medium">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
