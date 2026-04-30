import { useState, useEffect, useRef } from 'react';

const education = [
  {
    degree: 'MCA',
    institution: 'JIMS Rohini, IPU',
    period: '2024-2026',
    description: 'Master of Computer Applications',
    marks: '85%',
  },
  {
    degree: 'BCA',
    institution: 'Jamia Hamdard University',
    period: '2021-2024',
    description: 'Bachelor of Computer Applications',
    marks: '77%',
  },
  {
    degree: 'High School',
    institution: 'Kendriya Vidyalaya Rohini',
    period: '2021',
    description: 'Central Board of Secondary Education',
    marks: '83%',
  },
];

export default function Education() {
  const [activeIndex, setActiveIndex] = useState(0);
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
    <section ref={sectionRef} id="education" className="py-20 bg-white relative overflow-hidden">
      <div 
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${50 + mousePosition.x / 20}% ${50 + mousePosition.y / 20}%, rgba(245, 197, 24, 0.2) 0%, transparent 50%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-black">Education</h2>
          <div className="w-20 h-1 bg-yellow mx-auto mt-4"></div>
        </div>

        <div className="max-w-3xl mx-auto">
          {education.map((edu, index) => (
            <div 
              key={index}
              onMouseEnter={() => setActiveIndex(index)}
              className={`relative flex items-start gap-4 p-6 bg-gray-50 rounded-xl mb-4 transition-all duration-300 ${
                activeIndex === index ? 'shadow-lg scale-[1.02]' : 'shadow-sm'
              }`}
            >
              <div className="flex flex-col items-center">
                <div className={`w-4 h-4 rounded-full transition-colors ${activeIndex === index ? 'bg-yellow' : 'bg-gray-300'}`}></div>
                <div className="w-0.5 h-full bg-gray-200 last:hidden"></div>
              </div>
              <div className="flex-1">
                <span className="inline-block px-3 py-1 bg-yellow text-black text-sm font-medium rounded-full mb-2">
                  {edu.period}
                </span>
                <h3 className="text-xl font-heading font-bold text-black">{edu.degree}</h3>
                <p className="text-gray-600">{edu.institution}</p>
                <p className="text-sm text-gray-500 mt-1">{edu.description}</p>
              </div>
              <div className="flex items-center justify-center">
                <span className="text-2xl font-bold text-yellow">{edu.marks}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}