import React, { useState, useEffect } from 'react';
import { ChevronDown, Github, Linkedin, Mail, ExternalLink, Menu, X, Code, Palette, Smartphone, Database, Globe, Zap } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const sections = ['hero', 'about', 'skills', 'projects', 'contact'];
  
  const skills = [
    { name: 'React', icon: Code, level: 90 },
    { name: 'TypeScript', icon: Code, level: 85 },
    { name: 'Node.js', icon: Database, level: 80 },
    { name: 'UI/UX Design', icon: Palette, level: 75 },
    { name: 'React Native', icon: Smartphone, level: 70 },
    { name: 'PostgreSQL', icon: Database, level: 80 }
  ];

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A modern e-commerce solution built with React, Node.js, and PostgreSQL. Features include real-time inventory, payment processing, and admin dashboard.',
      tech: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=600',
      github: '#',
      live: '#'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management application with real-time updates, file sharing, and team communication features.',
      tech: ['React', 'TypeScript', 'Supabase', 'TailwindCSS'],
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600',
      github: '#',
      live: '#'
    },
    {
      title: 'Weather Dashboard',
      description: 'Beautiful weather application with location-based forecasts, interactive maps, and historical weather data visualization.',
      tech: ['React', 'Chart.js', 'Weather API', 'CSS'],
      image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=600',
      github: '#',
      live: '#'
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-gray-100/95 backdrop-blur-sm z-50 shadow-neumorphic">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold text-gray-800">Portfolio</div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {sections.map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`px-4 py-2 rounded-xl transition-all duration-300 capitalize ${
                    activeSection === section
                      ? 'text-blue-600 shadow-neumorphic-inset'
                      : 'text-gray-700 hover:text-blue-600 shadow-neumorphic hover:shadow-neumorphic-hover'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-xl shadow-neumorphic hover:shadow-neumorphic-hover transition-all duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 space-y-2">
              {sections.map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`block w-full text-left px-4 py-2 rounded-xl transition-all duration-300 capitalize ${
                    activeSection === section
                      ? 'text-blue-600 shadow-neumorphic-inset'
                      : 'text-gray-700 hover:text-blue-600 shadow-neumorphic'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center pt-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-6">
              John <span className="text-blue-600">Doe</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8">
              Full Stack Developer & UI/UX Designer
            </p>
            <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
              Creating digital experiences that blend beautiful design with powerful functionality. 
              Passionate about building solutions that make a difference.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <button
                onClick={() => scrollToSection('projects')}
                className="px-8 py-4 bg-blue-600 text-white rounded-xl shadow-neumorphic hover:shadow-neumorphic-hover transform hover:scale-105 transition-all duration-300 font-medium"
              >
                View My Work
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 text-gray-700 rounded-xl shadow-neumorphic hover:shadow-neumorphic-hover transform hover:scale-105 transition-all duration-300 font-medium"
              >
                Get In Touch
              </button>
            </div>

            <div className="flex justify-center space-x-6">
              <a href="#" className="p-3 rounded-xl shadow-neumorphic hover:shadow-neumorphic-hover transform hover:scale-110 transition-all duration-300 text-gray-600 hover:text-blue-600">
                <Github size={24} />
              </a>
              <a href="#" className="p-3 rounded-xl shadow-neumorphic hover:shadow-neumorphic-hover transform hover:scale-110 transition-all duration-300 text-gray-600 hover:text-blue-600">
                <Linkedin size={24} />
              </a>
              <a href="#" className="p-3 rounded-xl shadow-neumorphic hover:shadow-neumorphic-hover transform hover:scale-110 transition-all duration-300 text-gray-600 hover:text-blue-600">
                <Mail size={24} />
              </a>
            </div>
          </div>

          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <button
              onClick={() => scrollToSection('about')}
              className="p-2 rounded-full shadow-neumorphic hover:shadow-neumorphic-hover transition-all duration-300 text-gray-600"
            >
              <ChevronDown size={24} />
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">About Me</h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6">
                Passionate Developer with 5+ Years Experience
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                I'm a full-stack developer who loves creating digital experiences that are both 
                beautiful and functional. My journey started with a fascination for how things work, 
                which led me to programming and eventually to specializing in modern web technologies.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing to 
                open-source projects, or sharing knowledge through blog posts and community talks. 
                I believe in writing clean, maintainable code and creating user experiences that delight.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl shadow-neumorphic text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-1">50+</div>
                  <div className="text-gray-600">Projects</div>
                </div>
                <div className="p-4 rounded-xl shadow-neumorphic text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-1">5+</div>
                  <div className="text-gray-600">Years Experience</div>
                </div>
              </div>
            </div>
            
            <div className="order-1 md:order-2 flex justify-center">
              <div className="w-80 h-80 rounded-3xl shadow-neumorphic overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=600" 
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">Skills & Technologies</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => {
              const IconComponent = skill.icon;
              return (
                <div key={skill.name} className="p-6 rounded-xl shadow-neumorphic hover:shadow-neumorphic-hover transition-all duration-300 transform hover:scale-105 bg-white">
                  <div className="flex items-center mb-4">
                    <div className="p-3 rounded-xl shadow-neumorphic-inset mr-4">
                      <IconComponent size={24} className="text-blue-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">{skill.name}</h3>
                  </div>
                  
                  <div className="mb-2">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Proficiency</span>
                      <span>{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 shadow-neumorphic-inset">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">Featured Projects</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="group">
                <div className="p-6 rounded-xl shadow-neumorphic hover:shadow-neumorphic-hover transition-all duration-300 transform hover:scale-105 bg-gray-50">
                  <div className="mb-4 rounded-xl overflow-hidden shadow-neumorphic-inset">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{project.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span key={tech} className="px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded-lg shadow-neumorphic-inset">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex space-x-3">
                    <a 
                      href={project.github}
                      className="flex items-center px-4 py-2 text-gray-700 rounded-lg shadow-neumorphic hover:shadow-neumorphic-hover transition-all duration-300 text-sm font-medium"
                    >
                      <Github size={16} className="mr-2" />
                      Code
                    </a>
                    <a 
                      href={project.live}
                      className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg shadow-neumorphic hover:shadow-neumorphic-hover transition-all duration-300 text-sm font-medium"
                    >
                      <ExternalLink size={16} className="mr-2" />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-100">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">Let's Work Together</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-6">Get In Touch</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                I'm always interested in new opportunities and exciting projects. 
                Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
              
              <div className="space-y-4">
                <a href="mailto:john@example.com" className="flex items-center p-4 rounded-xl shadow-neumorphic hover:shadow-neumorphic-hover transition-all duration-300">
                  <Mail size={20} className="text-blue-600 mr-3" />
                  <span className="text-gray-700">john@example.com</span>
                </a>
                <a href="#" className="flex items-center p-4 rounded-xl shadow-neumorphic hover:shadow-neumorphic-hover transition-all duration-300">
                  <Linkedin size={20} className="text-blue-600 mr-3" />
                  <span className="text-gray-700">linkedin.com/in/johndoe</span>
                </a>
                <a href="#" className="flex items-center p-4 rounded-xl shadow-neumorphic hover:shadow-neumorphic-hover transition-all duration-300">
                  <Github size={20} className="text-blue-600 mr-3" />
                  <span className="text-gray-700">github.com/johndoe</span>
                </a>
              </div>
            </div>
            
            <div className="p-6 rounded-xl shadow-neumorphic bg-white">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl shadow-neumorphic-inset bg-gray-50 border-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 rounded-xl shadow-neumorphic-inset bg-gray-50 border-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl shadow-neumorphic-inset bg-gray-50 border-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 resize-none"
                    placeholder="Your message..."
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full px-6 py-3 bg-blue-600 text-white rounded-xl shadow-neumorphic hover:shadow-neumorphic-hover transform hover:scale-105 transition-all duration-300 font-medium"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-gray-600">
            © 2025 John Doe. Built with React & TailwindCSS
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;