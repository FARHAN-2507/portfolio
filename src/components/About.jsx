import { motion } from 'motion/react';

export default function About() {
  const highlights = [
    {
      title: 'Technical Expertise',
      description: 'Proficient in MERN stack development, with expertise in creating responsive web applications using modern JavaScript frameworks, RESTful APIs, and database management systems.',
    },
    {
      title: 'Collaborative Approach',
      description: 'Strong communication skills and team-oriented mindset, enabling effective collaboration with designers, stakeholders, and other developers.',
    },
    {
      title: 'Problem Solver',
      description: 'Analytical thinker with a passion for tackling complex challenges and finding elegant solutions through creative problem-solving and attention to detail.',
    },
  ];

  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="section-title font-heading text-black">About Me</h2>
          <p className="text-gray-500 mt-1">Passionate developer, continuous learner, problem solver.</p>
          <div className="w-20 h-1 bg-yellow mx-auto mt-2"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <p className="text-gray-600 leading-relaxed mb-4">
              I'm a results-driven full-stack developer with a passion for building innovative web solutions. 
              With strong problem-solving skills and attention to detail, I excel at transforming complex requirements 
              into efficient, user-friendly applications.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              My expertise spans across the entire development lifecycle — from conceptualization to deployment. 
              I'm constantly learning and adapting to new technologies, ensuring I deliver cutting-edge solutions 
              that meet modern industry standards.
            </p>
            <p className="text-gray-600 leading-relaxed">
              I believe in writing clean, maintainable code and creating seamless user experiences. 
              Whether working independently or as part of a team, I'm committed to delivering excellence 
              in every project I undertake.
            </p>
          </div>

          <div className="space-y-4">
            {highlights.map((item, index) => (
              <div key={index} className="p-5 bg-gray-50 rounded-lg border-l-4 border-yellow">
                <h3 className="font-heading font-semibold text-black mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}