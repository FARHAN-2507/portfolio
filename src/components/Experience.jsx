const experiences = [
  {
    role: 'Freelance Software Developer',
    company: 'Self-employed',
    period: '2022-Present',
    location: 'Remote',
    responsibilities: [
      'Designed and developed responsive web applications',
      'Implemented backend systems with Node.js/Express/MongoDB',
      'Created React interfaces',
      'Managed projects from concept to deployment',
    ],
  },
  {
    role: 'Student Developer',
    company: 'University Projects',
    period: '2021-2024',
    location: 'JIMS Rohini',
    responsibilities: [
      'Developed academic projects using modern technologies',
      'Collaborated with peers on team-based applications',
      'Participated in hackathons and coding competitions',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-16 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="section-title font-heading text-black">Work Experience</h2>
          <div className="w-20 h-1 bg-yellow mx-auto mt-2"></div>
        </div>

        <div className="space-y-6 relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-300 md:left-1/2 md:-translate-x-0.5"></div>

          {experiences.map((exp, index) => (
            <div key={index} className={`relative flex items-start gap-4 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              <div className="absolute left-4 w-3 h-3 rounded-full bg-yellow border-2 border-white md:left-1/2 md:-translate-x-1/2 z-10"></div>
              <div className={`ml-8 md:ml-0 md:w-1/2 p-5 bg-white rounded-lg shadow-sm ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-heading font-semibold text-black">{exp.role}</h3>
                    <p className="text-sm text-gray-500">{exp.company}</p>
                  </div>
                  <span className="px-2 py-1 bg-yellow text-black text-xs font-medium rounded-full">
                    {exp.period}
                  </span>
                </div>
                <p className="text-xs text-gray-400 mb-2">{exp.location}</p>
                <ul className="space-y-1">
                  {exp.responsibilities.map((resp, respIndex) => (
                    <li key={respIndex} className="text-sm text-gray-500 flex items-start gap-2">
                      <span className="text-yellow mt-1">•</span>
                      {resp}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}