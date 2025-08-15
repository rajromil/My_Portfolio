import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, Code, Briefcase, User, ArrowDown, ExternalLink, ChevronUp } from 'lucide-react';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

// Scroll to top button
const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 bg-gradient-to-r from-blue-500 to-purple-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 z-50 animate-bounce-in"
    >
      <ChevronUp size={24} />
    </button>
  );
};

// Navigation component with animations
const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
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

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-gray-900/95 backdrop-blur-md shadow-lg shadow-blue-500/10 border-b border-blue-500/20' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Enhanced Logo with Profile Avatar */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group animate-fade-in-left"
            onClick={() => scrollToSection('home')}
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 p-0.5 group-hover:from-purple-400 group-hover:to-pink-500 transition-all duration-300">
                <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-gray-900 animate-pulse"></div>
            </div>
            <div className="text-white text-xl md:text-2xl font-bold">
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent group-hover:from-purple-400 group-hover:to-pink-500 transition-all duration-300">
                ROMIL RAJ
              </span>
            </div>
          </div>
          
          {/* Enhanced Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {[
              { name: 'Home', id: 'home' },
              { name: 'About', id: 'about' },
              { name: 'Projects', id: 'projects' },
              { name: 'Contact', id: 'contact' }
            ].map((item, index) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-6 py-2 rounded-full transition-all duration-300 hover:scale-105 animate-fade-in-right relative group ${
                  activeSection === item.id 
                    ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-400 border border-blue-400/30' 
                    : 'text-white hover:text-blue-400 hover:bg-blue-500/10'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className="font-medium">{item.name}</span>
                {activeSection === item.id && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-purple-500/10 rounded-full animate-pulse"></div>
                )}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2 hover:bg-gray-800 rounded-lg transition-colors hover:scale-110 transform duration-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="relative w-6 h-6">
              <Menu 
                size={24} 
                className={`absolute transition-all duration-300 ${isMenuOpen ? 'opacity-0 rotate-45' : 'opacity-100 rotate-0'}`} 
              />
              <X 
                size={24} 
                className={`absolute transition-all duration-300 ${isMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-45'}`} 
              />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${
          isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="py-4 space-y-2">
            {[
              { name: 'Home', id: 'home' },
              { name: 'About', id: 'about' },
              { name: 'Projects', id: 'projects' },
              { name: 'Contact', id: 'contact' }
            ].map((item, index) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left text-white py-2 hover:text-blue-400 transition-all duration-300 hover:translate-x-2 ${
                  activeSection === item.id ? 'text-blue-400' : ''
                }`}
                style={{ 
                  animationDelay: `${index * 100}ms`,
                  transform: isMenuOpen ? 'translateX(0)' : 'translateX(-20px)'
                }}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

// Hero component with enhanced animations
const Hero = () => {
  const [ref, isIntersecting, hasIntersected] = useIntersectionObserver();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      ref={ref}
      id="home" 
      className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex items-center justify-center relative overflow-hidden pt-32 pb-16"
    >
      {/* Dynamic background with mouse interaction - enhanced with red tones */}
      <div 
        className="absolute inset-0 opacity-30 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(59, 130, 246, 0.1) 0%, rgba(239, 68, 68, 0.08) 30%, transparent 50%)`
        }}
      ></div>

      {/* Secondary red dynamic background */}
      <div 
        className="absolute inset-0 opacity-20 transition-all duration-1000"
        style={{
          background: `radial-gradient(circle at ${100 - mousePosition.x}% ${100 - mousePosition.y}%, rgba(220, 38, 127, 0.1) 0%, transparent 40%)`
        }}
      ></div>

      {/* Animated background elements - enhanced with red variants */}
      <div className="absolute inset-0 opacity-20">
        <div 
          className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500 rounded-full animate-float blur-xl"
          style={{ animationDelay: '0s' }}
        ></div>
        <div 
          className="absolute top-3/4 right-1/4 w-24 h-24 bg-purple-500 rounded-full animate-float blur-xl" 
          style={{ animationDelay: '1s' }}
        ></div>
        <div 
          className="absolute top-1/2 left-3/4 w-20 h-20 bg-pink-500 rounded-full animate-float blur-xl" 
          style={{ animationDelay: '2s' }}
        ></div>
        <div 
          className="absolute top-1/3 right-1/3 w-16 h-16 bg-cyan-500 rounded-full animate-float blur-xl" 
          style={{ animationDelay: '3s' }}
        ></div>
        {/* New red/orange dynamic elements */}
        <div 
          className="absolute top-2/3 left-1/6 w-28 h-28 bg-red-500 rounded-full animate-float blur-xl opacity-70" 
          style={{ animationDelay: '4s' }}
        ></div>
        <div 
          className="absolute top-1/6 right-2/3 w-20 h-20 bg-orange-500 rounded-full animate-float blur-xl opacity-60" 
          style={{ animationDelay: '5s' }}
        ></div>
        <div 
          className="absolute bottom-1/4 left-2/3 w-24 h-24 bg-rose-500 rounded-full animate-float blur-xl opacity-50" 
          style={{ animationDelay: '6s' }}
        ></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className={`transition-all duration-1000 ${hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Profile Picture Section */}
          <div className="flex flex-col lg:flex-row items-center justify-center gap-12 mb-12">
            <div className="relative group cursor-pointer">
              {/* Profile Picture Container with Enhanced Pop-out Effect */}
              <div className="relative w-48 h-48 md:w-64 md:h-64 lg:w-72 lg:h-72 transform transition-all duration-700 group-hover:scale-110 group-hover:-translate-y-4">
                {/* Outer Glow Ring - Enhanced for pop-out */}
                <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-blue-400/50 via-purple-500/50 to-pink-500/50 blur-lg opacity-0 group-hover:opacity-100 transition-all duration-700 animate-pulse"></div>
                
                {/* Animated Rings with Enhanced Effects */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-spin-slow p-1 group-hover:animate-spin transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-purple-500/50">
                  <div className="w-full h-full rounded-full bg-gray-900 group-hover:bg-gray-800 transition-colors duration-500"></div>
                </div>
                <div className="absolute inset-2 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-400 animate-spin-slow p-1 group-hover:animate-spin-reverse transition-all duration-500 group-hover:shadow-xl group-hover:shadow-blue-500/40" style={{ animationDelay: '1s' }}>
                  <div className="w-full h-full rounded-full bg-gray-900 group-hover:bg-gray-800 transition-colors duration-500"></div>
                </div>
                
                {/* Profile Picture with 3D Pop-out Effect */}
                <div className="absolute inset-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-1 group-hover:from-purple-500 group-hover:to-pink-500 transition-all duration-700 group-hover:shadow-2xl group-hover:shadow-purple-500/60 transform group-hover:scale-105">
                  <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center overflow-hidden transition-all duration-700 group-hover:scale-110 group-hover:shadow-inner relative">
                    <img 
                      src="/profile-photo.png" 
                      alt="Romil Raj - Full Stack Developer"
                      className="w-full h-full object-cover rounded-full transition-all duration-700 group-hover:scale-110 group-hover:brightness-110 group-hover:contrast-110"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                      }}
                    />
                    <User className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 text-white/80 group-hover:text-white transition-colors duration-300 hidden" />
                    
                    {/* Hover Overlay Effect */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-t from-transparent via-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                </div>
                
                {/* 3D Shadow Effect */}
                <div className="absolute inset-4 rounded-full bg-black/30 blur-xl transform translate-y-8 translate-x-2 opacity-0 group-hover:opacity-60 transition-all duration-700 -z-10"></div>
                
                {/* Floating Elements - positioned to not interfere with text */}
                <div className="absolute -top-2 -right-2 lg:-top-4 lg:-right-4 w-6 h-6 lg:w-8 lg:h-8 bg-green-400 rounded-full animate-bounce opacity-80 flex items-center justify-center transform group-hover:scale-125 group-hover:-translate-y-2 transition-all duration-500">
                  <Code className="w-3 h-3 lg:w-4 lg:h-4 text-gray-900" />
                </div>
                <div className="absolute -bottom-2 -left-2 lg:-bottom-4 lg:-left-4 w-6 h-6 lg:w-8 lg:h-8 bg-blue-400 rounded-full animate-bounce opacity-80 flex items-center justify-center transform group-hover:scale-125 group-hover:-translate-y-2 transition-all duration-500" style={{ animationDelay: '0.5s' }}>
                  <Briefcase className="w-3 h-3 lg:w-4 lg:h-4 text-gray-900" />
                </div>
              </div>
            </div>

            {/* Text Content */}
            <div className="text-center lg:text-left order-1 lg:order-2 flex-1 max-w-2xl">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Hi, I'm{' '}
                <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent font-bold hover:from-purple-400 hover:via-pink-500 hover:to-red-500 transition-all duration-700 cursor-pointer hover:scale-105 transform inline-block hover:animate-pulse hover:drop-shadow-2xl hover:text-shadow-glow">
                  ROMIL RAJ
                </span>
              </h1>
              <div className="space-y-2">
                <p className="text-xl md:text-2xl text-gray-300 animate-fade-in" style={{ animationDelay: '400ms' }}>
                  Full Stack Developer
                </p>
                <p className="text-lg md:text-xl text-gray-400 animate-fade-in max-w-2xl" style={{ animationDelay: '600ms' }}>
                  passionate about creating innovative digital experiences that bridge technology and creativity
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className={`flex flex-col sm:flex-row gap-6 justify-center mb-12 transition-all duration-1000 delay-300 ${
          hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <button
            onClick={scrollToProjects}
            className="group bg-gradient-to-r from-blue-500 to-purple-600 text-white px-10 py-4 rounded-xl text-lg font-semibold hover:scale-105 transform transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/25 relative overflow-hidden flex items-center justify-center space-x-2"
          >
            <span className="relative z-10 flex items-center space-x-2">
              <Briefcase className="w-5 h-5" />
              <span>View My Work</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
          </button>
          <button
            onClick={scrollToContact}
            className="group border-2 border-blue-500 text-blue-400 px-10 py-4 rounded-xl text-lg font-semibold hover:bg-blue-500 hover:text-white transform hover:scale-105 transition-all duration-300 relative overflow-hidden flex items-center justify-center space-x-2"
          >
            <span className="relative z-10 flex items-center space-x-2">
              <Mail className="w-5 h-5" />
              <span>Get In Touch</span>
            </span>
            <div className="absolute inset-0 bg-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
          </button>
        </div>

        {/* Enhanced Social Links */}
        <div className={`flex gap-6 justify-center transition-all duration-1000 delay-500 ${
          hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {[
            { Icon: Github, href: 'https://github.com/rajromil', color: 'hover:text-gray-300', label: 'GitHub' },
            { Icon: Linkedin, href: 'https://www.linkedin.com/in/romil-raj-80983728a/', color: 'hover:text-blue-400', label: 'LinkedIn' },
            { Icon: Mail, href: 'mailto:rajromilk23@gmail.com', color: 'hover:text-green-400', label: 'Email' }
          ].map(({ Icon, href, color, label }, index) => (
            <a
              key={index}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative text-white bg-white/10 backdrop-blur-sm p-4 rounded-full hover:bg-blue-500/20 hover:scale-110 transform transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25 ${color}`}
              style={{ animationDelay: `${index * 100}ms` }}
              title={label}
            >
              <Icon size={24} className="group-hover:animate-bounce relative z-10" />
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/20 group-hover:to-purple-500/20 transition-all duration-300"></div>
            </a>
          ))}
        </div>

        {/* Enhanced scroll indicator - moved to right side */}
        <div className="absolute bottom-20 right-8">
          <div className="flex flex-col items-center animate-bounce bg-gray-900/80 backdrop-blur-sm p-3 rounded-full border border-blue-500/30 hover:border-blue-500/60 transition-all duration-300">
            <div className="text-white/70 text-xs mb-1 whitespace-nowrap">Scroll</div>
            <div className="w-px h-6 bg-gradient-to-b from-blue-400 to-transparent mb-1"></div>
            <ArrowDown className="text-blue-400" size={20} />
          </div>
        </div>
      </div>
    </section>
  );
};

// About component with enhanced animations
const About = () => {
  const [ref, isIntersecting, hasIntersected] = useIntersectionObserver();
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const skills = [
    { name: 'HTML', level: 95, color: 'from-orange-400 to-red-600', icon: 'https://img.icons8.com/color/48/html-5--v1.png', iconType: 'image', shadow: 'shadow-orange-500/30' },
    { name: 'CSS', level: 90, color: 'from-blue-500 to-cyan-500', icon: 'https://img.icons8.com/?size=100&id=AY9OsTxmB7MH&format=png&color=000000', iconType: 'image', shadow: 'shadow-blue-500/30' },
    { name: 'JavaScript', level: 85, color: 'from-yellow-400 to-yellow-600', icon: 'https://img.icons8.com/?size=100&id=YX2eDFImIaWh&format=png&color=000000', iconType: 'image', shadow: 'shadow-yellow-500/30' },
    { name: 'React', level: 90, color: 'from-blue-400 to-blue-600', icon: 'https://img.icons8.com/?size=100&id=wPohyHO_qO1a&format=png&color=000000', iconType: 'image', shadow: 'shadow-blue-500/30' },
    { name: 'Node.js', level: 85, color: 'from-green-400 to-green-600', icon: 'https://img.icons8.com/?size=100&id=54087&format=png&color=000000', iconType: 'image', shadow: 'shadow-green-500/30' },
    { name: 'Express.js', level: 80, color: 'from-gray-500 to-gray-700', icon: 'https://img.icons8.com/?size=100&id=kg46nzoJrmTR&format=png&color=000000', iconType: 'image', shadow: 'shadow-gray-500/30' },
    { name: 'MongoDB', level: 80, color: 'from-green-200 to-green-700', icon: 'https://img.icons8.com/?size=100&id=8rKdRqZFLurS&format=png&color=000000', iconType: 'image', shadow: 'shadow-green-500/30' },
    { name: 'GitHub', level: 88, color: 'from-gray-600 to-gray-800', icon: 'https://img.icons8.com/?size=100&id=3tC9EQumUAuq&format=png&color=000000', iconType: 'image', shadow: 'shadow-gray-500/30' },
    { name: 'C++', level: 82, color: 'from-blue-600 to-indigo-700', icon: 'https://img.icons8.com/?size=100&id=40669&format=png&color=000000', iconType: 'image', shadow: 'shadow-blue-600/30' },
    { name: 'Java', level: 80, color: 'from-red-500 to-orange-600', icon: 'https://img.icons8.com/?size=100&id=13679&format=png&color=000000', iconType: 'image', shadow: 'shadow-red-500/30' },
    { name: 'Python', level: 85, color: 'from-green-500 to-blue-600', icon: 'https://img.icons8.com/?size=100&id=13441&format=png&color=000000', iconType: 'image', shadow: 'shadow-green-500/30' },
    { name: 'SQL', level: 78, color: 'from-purple-500 to-pink-600', icon: 'https://img.icons8.com/?size=100&id=UFXRpPFebwa2&format=png&color=000000', iconType: 'image', shadow: 'shadow-purple-500/30' },
    { name: 'ChatGPT', level: 90, color: 'from-emerald-400 to-teal-600', icon: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg', iconType: 'image', shadow: 'shadow-emerald-500/30' }
  ];

  return (
    <section ref={ref} id="about" className="bg-gray-900 text-white py-20 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 text-9xl font-bold text-blue-500 select-none animate-pulse-slow">CODE</div>
        <div className="absolute bottom-20 right-10 text-9xl font-bold text-purple-500 select-none animate-pulse-slow">CREATE</div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className={`transition-all duration-1000 delay-200 ${
            hasIntersected ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <h3 className="text-2xl font-semibold mb-6 text-blue-400 flex items-center gap-3">
              <Code className="animate-bounce" />
              Skills & Technologies
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {skills.map((skill, index) => (
                <div
                  key={skill.name}
                  className={`bg-gradient-to-r from-gray-800 to-gray-700 p-4 rounded-lg border border-gray-600 hover:border-blue-500/50 transform hover:scale-105 transition-all duration-300 hover:shadow-lg ${skill.shadow} cursor-pointer group`}
                  style={{ animationDelay: `${index * 100}ms` }}
                  onMouseEnter={() => setHoveredSkill(skill.name)}
                  onMouseLeave={() => setHoveredSkill(null)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      {/* 3D Tech Icon */}
                      <div className="relative">
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${skill.color} flex items-center justify-center transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 shadow-lg ${skill.shadow} border border-white/20`}>
                          {skill.iconType === 'image' ? (
                            <img 
                              src={skill.icon} 
                              alt={skill.name}
                              className="w-8 h-8 group-hover:animate-bounce"
                            />
                          ) : (
                            <span className="text-white text-lg font-bold group-hover:animate-bounce">
                              {skill.icon}
                            </span>
                          )}
                        </div>
                        {/* 3D Shadow Effect */}
                        <div className={`absolute top-1 left-1 w-12 h-12 rounded-lg bg-gradient-to-br ${skill.color} opacity-30 -z-10 transform translate-x-1 translate-y-1 group-hover:translate-x-2 group-hover:translate-y-2 transition-all duration-300`}></div>
                      </div>
                      <span className="font-medium text-white">{skill.name}</span>
                    </div>
                    <span className="text-blue-400 text-sm font-semibold">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-600 rounded-full h-2 overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ${
                        hoveredSkill === skill.name ? 'animate-glow' : ''
                      }`}
                      style={{ 
                        width: hasIntersected ? `${skill.level}%` : '0%',
                        transitionDelay: `${index * 200}ms`
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className={`transition-all duration-1000 delay-400 ${
            hasIntersected ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <h3 className="text-2xl font-semibold mb-6 text-blue-400 flex items-center gap-3">
              <User className="animate-bounce" style={{ animationDelay: '0.5s' }} />
              Background
            </h3>
            <div className="space-y-6 text-gray-300 leading-relaxed">
              <div className="bg-gradient-to-r from-gray-800/50 to-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-blue-500/30 transition-all duration-300">
                <p className="mb-4">
                  I'm a passionate Full Stack Developer with expertise in modern web technologies. 
                  I love creating innovative digital experiences that solve real-world problems. With over 600+ Data Structures and Algorithm questions solved across various platforms, I constantly sharpen my problem-solving skills and enjoy tackling complex algorithmic challenges. This strong foundation in DSA helps me write efficient, optimized code and approach development with a analytical mindset.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Problem Solver', 'Creative Thinker', 'Team Player', 'DSA Enthusiast', 'Algorithm Expert'].map((trait, index) => (
                    <span 
                      key={trait}
                      className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm hover:bg-blue-500/30 transition-colors cursor-default"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-gray-800/50 to-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-purple-500/30 transition-all duration-300">
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0">
                    {/* BIT Mesra College Logo */}
                    <div className="w-16 h-16 flex items-center justify-center overflow-hidden">
                      <img 
                        src="/bit-mesra-logo.png" 
                        alt="BIRLA INSTITUTE OF TECHNOLOGY Mesra Logo"
                        className="w-14 h-14 object-contain"
                        onError={(e) => {
                          // Fallback to gradient placeholder if image fails to load
                          e.target.style.display = 'none';
                          e.target.parentElement.innerHTML = '<div class="w-14 h-14 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">BIT</div>';
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-blue-400 mb-2">Education</h4>
                    <p className="mb-2">
                      Currently pursuing <strong>Bachelor of Technology (B.Tech)</strong> in <strong>Electronics and Communication Engineering</strong> from <strong>BIRLA INSTITUTE OF TECHNOLOGY</strong>, Mesra, Ranchi, India.
                    </p>
                    <p className="mb-3">
                      This technical foundation combined with my passion for software development gives me a unique perspective in creating efficient, well-architected solutions. I believe in writing clean, efficient code and creating user-friendly interfaces while maintaining strong engineering principles.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {['Engineering Mindset', 'Technical Foundation', 'Innovation', 'Research Oriented'].map((skill, index) => (
                        <span 
                          key={skill}
                          className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded-full text-xs hover:bg-purple-500/30 transition-colors cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span>Available for opportunities</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                    <span>Open to collaborations</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-gray-800/50 to-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-green-500/30 transition-all duration-300">
                <h4 className="text-lg font-semibold text-green-400 mb-4">Leadership & Responsibilities</h4>
                <div className="space-y-4">
                  <div className="border-l-4 border-purple-500 pl-4">
                    <div className="flex items-start gap-3 mb-2">
                      <div className="flex-shrink-0">
                        {/* ECE Society Logo */}
                        <div className="w-12 h-12 flex items-center justify-center overflow-hidden">
                          <img 
                            src="/ece-society-logo.png" 
                            alt="ECE Society Logo"
                            className="w-10 h-10 object-contain"
                            onError={(e) => {
                              // Fallback to gradient placeholder if image fails to load
                              e.target.style.display = 'none';
                              e.target.parentElement.innerHTML = '<div class="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">ECE</div>';
                            }}
                          />
                        </div>
                      </div>
                     
                      <div className="flex-1">
                        <h5 className="font-semibold text-purple-400">Software Coordinator</h5>
                        <p className="text-sm text-gray-400 mb-1">ECE Society, BIT Mesra • 2025 – Present</p>
                      </div>
                    </div>
                    <p className="text-sm ml-15">Organized Coding events and quizzes for TECH-A-THON event on Unstop with 3000+ participants; conducted coding contests, tech events, and workshops on programming for juniors in college.</p>
                  </div>
                  
                  <div className="border-l-4 border-blue-500 pl-4">
                    <div className="flex items-start gap-3 mb-2">
                      <div className="flex-shrink-0">
                        {/* 180 Degrees Consulting Logo */}
                        <div className="w-12 h-12 flex items-center justify-center overflow-hidden">
                          <img 
                            src="/180degrees-logo.jpg" 
                            alt="180 Degrees Consulting Logo"
                            className="w-10 h-10 object-contain"
                            onError={(e) => {
                              // Fallback to gradient placeholder if image fails to load
                              e.target.style.display = 'none';
                              e.target.parentElement.innerHTML = '<div class="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">180°</div>';
                            }}
                          />
                        </div>
                      </div>
                       <div className="flex-1">
                        <h5 className="font-semibold text-blue-400">Technical Consultant</h5>
                        <p className="text-sm text-gray-400 mb-1">180 Degrees Consulting BIT Mesra • 2025 – Present</p>
                      </div>
                    </div>
                    <p className="text-sm ml-15">Built resources module for the Website using React, Node.js and Express to provide 24/7 academic access to study materials for 500+ users. Integrated and tested REST APIs using Postman.</p>
                  </div>
                  
                  <div className="border-l-4 border-yellow-500 pl-4">
                    <div className="flex items-start gap-3 mb-2">
                      <div className="flex-shrink-0">
                        {/* NSS Logo */}
                        <div className="w-12 h-12 flex items-center justify-center overflow-hidden">
                          <img 
                            src="/nss-logo.png" 
                            alt="NSS BIT Mesra Logo"
                            className="w-10 h-10 object-contain"
                            onError={(e) => {
                              // Fallback to gradient placeholder if image fails to load
                              e.target.style.display = 'none';
                              e.target.parentElement.innerHTML = '<div class="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">NSS</div>';
                            }}
                          />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h5 className="font-semibold text-yellow-400">Joint Treasurer</h5>
                        <p className="text-sm text-gray-400 mb-1">NSS BIT Mesra • 2025 – Present</p>
                      </div>
                    </div>
                    <p className="text-sm ml-15">Managed finances for social events; volunteered for Jubilee Celebration with the President of India as chief guest.</p>
                  </div>
                  
                  <div className="border-l-4 border-pink-500 pl-4">
                    <div className="flex items-start gap-3 mb-2">
                      <div className="flex-shrink-0">
                        {/* Ehsaas Dramatics Society Logo */}
                        <div className="w-12 h-12 flex items-center justify-center overflow-hidden">
                          <img 
                            src="/ehsaas-dramatics-logo.jpg" 
                            alt="Ehsaas Dramatics Society Logo"
                            className="w-10 h-10 object-contain"
                            onError={(e) => {
                              // Fallback to gradient placeholder if image fails to load
                              e.target.style.display = 'none';
                              e.target.parentElement.innerHTML = '<div class="w-10 h-10 bg-gradient-to-br from-pink-400 to-pink-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">🎭</div>';
                            }}
                          />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h5 className="font-semibold text-pink-400">Stage Play Coordinator & Actor</h5>
                        <p className="text-sm text-gray-400 mb-1">Ehsaas Dramatics Society, BIT Mesra • 2025 – Present</p>
                      </div>
                    </div>
                    <p className="text-sm ml-15">Led stage productions, coordinated rehearsals, managed backstage operations, and performed in key roles. Enhanced creative expression and teamwork skills through theatrical performances.</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-gray-800/50 to-gray-700/50 p-6 rounded-lg border border-gray-600 hover:border-pink-500/30 transition-all duration-300">
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0">
                    {/* GSSoC 2025 Logo */}
                    <div className="w-16 h-16 flex items-center justify-center overflow-hidden">
                      <img 
                        src="/gssoc-2025-logo.png" 
                        alt="GirlScript Summer of Code 2025 Logo"
                        className="w-14 h-14 object-contain"
                        onError={(e) => {
                          // Fallback to gradient placeholder if image fails to load
                          e.target.style.display = 'none';
                          e.target.parentElement.innerHTML = '<div class="w-14 h-14 bg-gradient-to-br from-pink-400 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">GSSoC</div>';
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-pink-400 mb-2 flex items-center gap-2">
                      Open Source Contributions
                      <span className="text-xs bg-pink-500/20 text-pink-300 px-2 py-1 rounded-full">2025</span>
                    </h4>
                    <p className="mb-3">
                      When I'm not coding, you can find me exploring new frameworks, contributing to open source projects, and solving algorithmic challenges. I'm an active contributor to <strong>GirlScript Summer of Code (GSSoC) 2025</strong>, where I collaborate with developers worldwide to build impactful solutions and give back to the developer community.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {['Open Source Contributor', 'Community Builder', 'Knowledge Sharing', 'GSSoC 2025'].map((activity, index) => (
                        <span 
                          key={activity}
                          className="bg-pink-500/20 text-pink-300 px-2 py-1 rounded-full text-xs hover:bg-pink-500/30 transition-colors cursor-default"
                        >
                          {activity}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-gray-400">
                      I'm always excited about the next challenge and love sharing knowledge with fellow developers!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Projects component with enhanced animations
const Projects = () => {
  const [ref, isIntersecting, hasIntersected] = useIntersectionObserver();
  const [selectedProject, setSelectedProject] = useState(0);

  const projects = [
    {
      title: 'Learn-Ton LMS',
      description: 'Complete Learning Management System with modern UI for seamless online learning. Features course management, progress tracking, secure payments with Stripe, video storage with Cloudinary, and user authentication with Clerk.',
      tech: ['React 18', 'Node.js', 'Express.js', 'MongoDB', 'Stripe', 'Cloudinary', 'Clerk'],
      gradient: 'from-purple-500 to-indigo-600',
      bgColor: 'from-purple-500/10 to-indigo-600/10',
      status: 'Live - Being Updated',
      icon: '🏮',
      shadow: 'shadow-purple-500/30',
      demoUrl: 'https://lms-full-stack-psi-eight.vercel.app/', 
      codeUrl: 'https://github.com/rajromil/Learn-Ton'    },
    {
      title: 'Crypto Coin Watch',
      description: 'Responsive website showing real-time crypto data with price fluctuations. Integrated CoinGecko API for live charts, trending coins, and detailed statistics. Features dynamic routing and auto-scrolling carousel with optimized dark-themed UI.',
      tech: ['React.js', 'Material-UI', 'Context API', 'CoinGecko API', 'Netlify'],
      gradient: 'from-yellow-500 to-orange-600',
      bgColor: 'from-yellow-500/10 to-orange-600/10',
      status: 'Live',
      icon: '₿',
      shadow: 'shadow-yellow-500/30',
      demoUrl: 'https://crypto-coinwatch.netlify.app/', 
      codeUrl: 'https://github.com/rajromil/Crypto_Coin_Watch' 
    },
    {
      title: 'Quark Quiz Game',
      description: 'Fun and humorous India-themed quiz with 10 quirky questions. Features clean responsive design, background music, meme-style sound effects, instant feedback, real-time score tracking, and personalized result messages.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Audio API'],
      gradient: 'from-orange-500 to-green-600',
      bgColor: 'from-orange-500/10 to-green-600/10',
      status: 'Completed',
      icon: '💡',
      shadow: 'shadow-orange-500/30',
      demoUrl: '#', 
      codeUrl: '#' 
    }
  ];

  return (
    <section ref={ref} id="projects" className="bg-black text-white py-20 px-4 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 border border-blue-500 rounded-full animate-spin-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 border border-purple-500 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse' }}></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and passion for development
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mx-auto mt-4 rounded-full"></div>
        </div>
        
        {/* Project navigation */}
        <div className={`flex justify-center mb-12 transition-all duration-1000 delay-200 ${
          hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="flex bg-gray-900 rounded-lg p-1 border border-gray-700">
            {projects.map((project, index) => (
              <button
                key={index}
                onClick={() => setSelectedProject(index)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                  selectedProject === index
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                {project.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Featured project display */}
        <div className={`mb-12 transition-all duration-1000 delay-400 ${
          hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className={`bg-gradient-to-br ${projects[selectedProject].bgColor} rounded-2xl p-8 border border-gray-700 hover:border-blue-500/50 transition-all duration-500 ${projects[selectedProject].shadow}`}>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  {/* 3D Project Icon */}
                  <div className="relative">
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${projects[selectedProject].gradient} flex items-center justify-center transform hover:rotate-12 hover:scale-110 transition-all duration-300 shadow-lg ${projects[selectedProject].shadow} border border-white/20`}>
                      <span className="text-white text-2xl">{projects[selectedProject].icon}</span>
                    </div>
                    {/* 3D Shadow Effect */}
                    <div className={`absolute top-0 left-0 w-16 h-16 rounded-xl bg-gradient-to-br ${projects[selectedProject].gradient} opacity-30 -z-10 transform translate-x-2 translate-y-2`}></div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{projects[selectedProject].title}</h3>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      projects[selectedProject].status === 'Live' 
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                        : projects[selectedProject].status === 'In Development'
                        ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                        : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    }`}>
                      {projects[selectedProject].status}
                    </span>
                  </div>
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {projects[selectedProject].description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {projects[selectedProject].tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-gray-800/50 text-gray-300 px-3 py-1 rounded-full text-sm border border-gray-600 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a 
                    href={projects[selectedProject].demoUrl || '#'} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 group"
                  >
                    <ExternalLink size={16} className="group-hover:animate-bounce" />
                    <span>Live Demo</span>
                  </a>
                  <a 
                    href={projects[selectedProject].codeUrl || '#'} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 border border-gray-600 hover:border-blue-500 text-gray-300 hover:text-white px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 group"
                  >
                    <Github size={16} className="group-hover:animate-bounce" />
                    <span>Source Code</span>
                  </a>
                </div>
              </div>
              <div className="relative">
                <div className={`w-full h-64 bg-gradient-to-br ${projects[selectedProject].gradient} rounded-xl opacity-20 animate-pulse-slow`}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className={`text-8xl animate-float bg-gradient-to-br ${projects[selectedProject].gradient} bg-clip-text text-transparent filter drop-shadow-lg`}>
                      {projects[selectedProject].icon}
                    </div>
                    {/* 3D Shadow for large icon */}
                    <div className="absolute top-0 left-0 text-8xl animate-float opacity-30 transform translate-x-2 translate-y-2 -z-10">
                      {projects[selectedProject].icon}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* All projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700 hover:border-blue-500/50 transform hover:scale-105 transition-all duration-500 hover:shadow-2xl ${project.shadow} group cursor-pointer ${
                hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ 
                animationDelay: `${600 + index * 200}ms`,
                transitionDelay: `${index * 100}ms`
              }}
              onClick={() => setSelectedProject(index)}
            >
              <div className="flex items-center justify-between mb-4">
                {/* 3D Project Icon */}
                <div className="relative">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${project.gradient} flex items-center justify-center transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 shadow-lg ${project.shadow} border border-white/20`}>
                    <span className="text-white text-xl group-hover:animate-bounce">{project.icon}</span>
                  </div>
                  {/* 3D Shadow Effect */}
                  <div className={`absolute top-0 left-0 w-12 h-12 rounded-lg bg-gradient-to-br ${project.gradient} opacity-30 -z-10 transform translate-x-1 translate-y-1 group-hover:translate-x-2 group-hover:translate-y-2 transition-all duration-300`}></div>
                </div>
                <div className={`flex-1 ml-4 h-2 bg-gradient-to-r ${project.gradient} rounded-full group-hover:animate-glow`}></div>
              </div>
              
              <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-blue-300 transition-colors">
                {project.title}
              </h3>
              
              <p className="text-gray-400 mb-4 leading-relaxed text-sm line-clamp-3">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.slice(0, 3).map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="bg-gray-700/50 text-gray-300 px-2 py-1 rounded-full text-xs hover:bg-blue-600/20 hover:text-blue-300 transition-all duration-300"
                  >
                    {tech}
                  </span>
                ))}
                {project.tech.length > 3 && (
                  <span className="bg-gray-600/50 text-gray-400 px-2 py-1 rounded-full text-xs">
                    +{project.tech.length - 3} more
                  </span>
                )}
              </div>
              
              <div className="flex gap-3">
                <a 
                  href={project.demoUrl || '#'} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-blue-400 hover:text-blue-300 transition-colors text-sm group-hover:scale-110 transform duration-300"
                >
                  <ExternalLink size={14} />
                  <span>Demo</span>
                </a>
                <a 
                  href={project.codeUrl || '#'} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-gray-400 hover:text-white transition-colors text-sm group-hover:scale-110 transform duration-300"
                >
                  <Github size={14} />
                  <span>Code</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact component with enhanced animations
const Contact = () => {
  const [ref, isIntersecting, hasIntersected] = useIntersectionObserver();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: '', email: '', message: '' });
      alert('Message sent successfully!');
    }, 2000);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section ref={ref} id="contact" className="bg-gray-900 text-white py-20 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-9xl font-bold text-blue-500 select-none animate-pulse-slow">
          CONNECT
        </div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-4">
            I'm always interested in hearing about new opportunities and creative projects.
          </p>
          <p className="text-lg text-gray-400">
            Let's build something amazing together!
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-blue-500 mx-auto mt-4 rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className={`space-y-8 transition-all duration-1000 delay-200 ${
            hasIntersected ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <div className="bg-gradient-to-br from-gray-800 to-gray-700 p-6 rounded-xl border border-gray-600 hover:border-blue-500/50 transform hover:scale-105 transition-all duration-300 group">
              <div className="text-blue-400 mb-4 flex justify-center group-hover:animate-bounce">
                <Mail size={48} className="animate-float" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-center">Email</h3>
              <p className="text-gray-300 text-center">rajromilk23@gmail.com</p>
              <div className="mt-4 text-center">
                <a 
                  href="mailto:rajromilk23@gmail.com"
                  className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
                >
                  <Mail size={16} />
                  Send Email
                </a>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-gray-800 to-gray-700 p-6 rounded-xl border border-gray-600 hover:border-blue-500/50 transform hover:scale-105 transition-all duration-300 group">
              <div className="text-blue-400 mb-4 flex justify-center group-hover:animate-bounce">
                <Briefcase size={48} className="animate-float" style={{ animationDelay: '1s' }} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-center">Location</h3>
              <p className="text-gray-300 text-center">BIT MESRA Ranchi Jharkhand</p>
              <p className="text-gray-400 text-sm text-center mt-2">Available for remote work</p>
            </div>

            <div className="bg-gradient-to-br from-gray-800 to-gray-700 p-6 rounded-xl border border-gray-600 hover:border-purple-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-center text-purple-400">Connect with me</h3>
              <div className="flex justify-center gap-4">
                {[
                  { Icon: Github, href: 'https://github.com/rajromil', color: 'hover:text-gray-300' },
                  { Icon: Linkedin, href: 'https://www.linkedin.com/in/romil-raj-80983728a/', color: 'hover:text-blue-400' },
                  { Icon: Mail, href: 'mailto:rajromilk23@gmail.com', color: 'hover:text-green-400' }
                ].map(({ Icon, href, color }, index) => (
                  <a
                    key={index}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-gray-400 ${color} transform hover:scale-125 transition-all duration-300 p-2 rounded-full hover:bg-gray-600/50`}
                  >
                    <Icon size={24} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`transition-all duration-1000 delay-400 ${
            hasIntersected ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-300 hover:border-gray-500"
                  placeholder="Your Name"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-300 hover:border-gray-500"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-300 hover:border-gray-500 resize-none"
                  placeholder="Tell me about your project or just say hello!"
                />
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:scale-105 transform transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none relative overflow-hidden group"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Mail size={20} />
                      Send Message
                    </>
                  )}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer component with animations
const Footer = () => {
  const [ref, isIntersecting, hasIntersected] = useIntersectionObserver();

  return (
    <footer ref={ref} className="bg-black text-white py-12 px-4 border-t border-gray-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute bottom-4 left-4 text-6xl font-bold text-blue-500 select-none">💻</div>
        <div className="absolute top-4 right-4 text-6xl font-bold text-purple-500 select-none">✨</div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className={`text-center transition-all duration-1000 ${
          hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              ROMIL RAJ
            </h3>
            <p className="text-gray-400 mb-6">
              Building digital experiences that make a difference
            </p>
          </div>

          <div className="flex justify-center gap-8 mb-8">
            {[
              { Icon: Github, href: 'https://github.com/rajromil', label: 'GitHub' },
              { Icon: Linkedin, href: 'https://www.linkedin.com/in/romil-raj-80983728a/', label: 'LinkedIn' },
              { Icon: Mail, href: 'mailto:rajromilk23@gmail.com', label: 'Email' }
            ].map(({ Icon, href, label }, index) => (
              <a
                key={index}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group text-gray-400 hover:text-blue-400 transition-all duration-300 hover:scale-125 transform flex flex-col items-center gap-2"
                aria-label={label}
              >
                <Icon size={24} className="group-hover:animate-bounce" />
                <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {label}
                </span>
              </a>
            ))}
          </div>

          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-400">
              © 2025 Romil Raj. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Built using React & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

const Index = () => {
  return (
    <div className="overflow-x-hidden">
      <Navigation />
      <Hero />
      <About />
      <Projects />
      <Contact />
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Index;

