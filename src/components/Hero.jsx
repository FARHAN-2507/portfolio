import { useState, useEffect, useRef } from 'react';
import meImage from '../assets/me.jpeg';

const words = ['Software Developer', 'Full-Stack Developer', 'Problem Solver'];

const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/FARHAN-2507', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/md-farhan-505334325/', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg' },
];

export default function Hero() {
  const [displayText, setDisplayText] = useState('');
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showCursor, setShowCursor] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);
  
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);
    return () => clearInterval(cursorInterval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left - rect.width / 2,
          y: e.clientY - rect.top - rect.height / 2,
        });
      }
    };
    
    const hero = heroRef.current;
    if (hero) {
      hero.addEventListener('mousemove', handleMouseMove);
      return () => hero.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  useEffect(() => {
    const currentWord = words[currentWordIndex];
    
    if (!isDeleting) {
      const timeout = setTimeout(() => {
        if (displayText.length < currentWord.length) {
          setDisplayText(currentWord.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2500);
        }
      }, 120);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        if (displayText.length > 0) {
          setDisplayText(currentWord.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }
      }, 60);
      return () => clearTimeout(timeout);
    }
  }, [displayText, isDeleting, currentWordIndex]);

  const scrollToSection = (sectionId) => {
    const element = document.querySelector(sectionId);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={heroRef} className="min-h-screen flex items-center justify-center bg-gray-50 py-20 relative overflow-hidden">
      <div 
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${50 + mousePosition.x / 20}% ${50 + mousePosition.y / 20}%, rgba(245, 197, 24, 0.3) 0%, transparent 50%)`,
        }}
      />
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-yellow/20 rounded-full animate-pulse"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left order-2 md:order-1">
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-black mb-4">
              MD FARHAN<span className="text-yellow">.</span>
            </h1>
            
            <p className="text-2xl md:text-4xl text-gray-700 mb-6 min-h-[3.5rem] flex items-center justify-center md:justify-start">
              {displayText}
              <span 
                className={`w-0.5 h-10 bg-yellow ml-1 transition-opacity ${showCursor ? 'opacity-100' : 'opacity-0'}`}
              ></span>
            </p>

            <p className="text-gray-500 mb-8 max-w-xl mx-auto md:mx-0 text-lg">
              I'm a passionate developer specializing in building extraordinary web applications 
              with a focus on both frontend and backend technologies.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mb-10">
              <button
                onClick={() => scrollToSection('#projects')}
                className="px-8 py-3 rounded-full bg-yellow text-black font-semibold hover:shadow-xl transition-all hover:-translate-y-1"
              >
                View My Work
              </button>
              <button
                onClick={() => scrollToSection('#contact')}
                className="px-8 py-3 rounded-full border-2 border-black text-black font-semibold hover:bg-black hover:text-white transition-all"
              >
                Get In Touch
              </button>
            </div>

            <div className="flex justify-center md:justify-start gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center hover:bg-yellow hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  <img src={social.logo} alt={social.name} className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>

          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-yellow rounded-full blur-3xl opacity-30 animate-pulse"></div>
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-yellow shadow-2xl">
                <img 
                  src={meImage}
                  alt="MD FARHAN" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentNode.innerHTML = `
                      <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                        <span className="text-6xl text-gray-400">👤</span>
                      </div>
                    `;
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-gray-400 uppercase tracking-widest">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-gray-300 flex justify-center pt-1">
          <div className="w-1.5 h-3 bg-yellow rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>
  );
}