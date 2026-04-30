import { useState, useEffect, useRef } from 'react';
import bcgDataScience from '../assets/certificates/bcg.png';
import bubbleNoCode from '../assets/certificates/no code.png';
import deloitteTech from '../assets/certificates/deloitte.png';
import freecodecampPython from '../assets/certificates/freecode.png';
import linkedinDataScience from '../assets/certificates/linkedin.png';
import oracleDB from '../assets/certificates/oracle.png';
import reliancePython from '../assets/certificates/python.png';
import tataGenAI from '../assets/certificates/tata.png';
import AWS from '../assets/certificates/aws.png';


const certifications = [
  { 
    name: 'BCG Data Science Simulation', 
    provider: 'Boston Consulting Group', 
    year: '2024',
    image: bcgDataScience,
    url: 'https://drive.google.com/drive/u/0/folders/1Y_epGgTh7GTCSzTDk9JWyq_yZiX-F1wI'
  },
  { 
    name: 'No-Code Dev Bubble.io', 
    provider: 'Bubble', 
    year: '2024',
    image: bubbleNoCode,
    url: 'https://drive.google.com/drive/u/0/folders/1Y_epGgTh7GTCSzTDk9JWyq_yZiX-F1wI'
  },
  { 
    name: 'Deloitte Tech Simulation', 
    provider: 'Deloitte', 
    year: '2024',
    image: deloitteTech,
    url: 'https://drive.google.com/drive/u/0/folders/1Y_epGgTh7GTCSzTDk9JWyq_yZiX-F1wI'
  },
  { 
    name: 'freeCodeCamp Python Analysis', 
    provider: 'freeCodeCamp', 
    year: '2023',
    image: freecodecampPython,
    url: 'https://drive.google.com/drive/u/0/folders/1Y_epGgTh7GTCSzTDk9JWyq_yZiX-F1wI'
  },
  { 
    name: 'LinkedIn Data Science Basics', 
    provider: 'LinkedIn', 
    year: '2023',
    image: linkedinDataScience,
    url: 'https://drive.google.com/drive/u/0/folders/1Y_epGgTh7GTCSzTDk9JWyq_yZiX-F1wI'
  },
  { 
    name: 'Oracle DB Foundations', 
    provider: 'Oracle', 
    year: '2025',
    image: oracleDB,
    url: 'https://drive.google.com/drive/u/0/folders/1Y_epGgTh7GTCSzTDk9JWyq_yZiX-F1wI'
  },
  { 
    name: 'Python Programming', 
    provider: 'Reliance Foundation', 
    year: '2023',
    image: reliancePython,
    url: 'https://drive.google.com/drive/u/0/folders/1Y_epGgTh7GTCSzTDk9JWyq_yZiX-F1wI'
  },
  { 
    name: 'TATA GenAI Analytics', 
    provider: 'TATA', 
    year: '2024',
    image: tataGenAI,
    url: 'https://drive.google.com/drive/u/0/folders/1Y_epGgTh7GTCSzTDk9JWyq_yZiX-F1wI'
  },
  { 
    name: 'AWS Cloud Practitioner', 
    provider: 'Amazon Web Services', 
    year: '2025',
    image: AWS,
    url: 'https://drive.google.com/drive/u/0/folders/1Y_epGgTh7GTCSzTDk9JWyq_yZiX-F1wI'
  }
];

export default function Certifications() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left - rect.width / 2,
          y: e.clientY - rect.top - rect.height / 2,
        });
      }
    };
    
    const section = sectionRef.current;
    if (section) {
      section.addEventListener('mousemove', handleMouseMove);
      return () => section.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  return (
    <section ref={sectionRef} id="certifications" className="py-20 bg-gray-900 relative overflow-hidden">
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${50 + mousePosition.x / 20}% ${50 + mousePosition.y / 20}%, rgba(245, 197, 24, 0.3) 0%, transparent 50%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">Certifications</h2>
          <div className="w-20 h-1 bg-yellow mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <a
              key={index}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-xl overflow-hidden hover:scale-105 transition-all duration-300 shadow-lg"
            >
              <div className="h-40 bg-gray-800 relative">
                <img 
                  src={cert.image}
                  alt={cert.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="absolute inset-0 bg-gray-700 hidden items-center justify-center">
                  <span className="text-4xl">📜</span>
                </div>
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white font-medium flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    View Certificate
                  </span>
                </div>
              </div>
              <div className="p-4 bg-white">
                <h3 className="font-heading font-semibold text-black text-lg mb-1 group-hover:text-yellow transition-colors">
                  {cert.name}
                </h3>
                <p className="text-gray-600 text-sm">{cert.provider}</p>
                <p className="text-yellow text-xs mt-1">{cert.year}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}