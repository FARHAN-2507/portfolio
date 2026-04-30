import { useState } from 'react';
import fitclub from '../assets/fitclub.png';
import frs from '../assets/frs.png';
import charbot from '../assets/symptom chatbot.png';
import tns from '../assets/tns.png';

const projects = [
  {
    title: 'The Fit-Club',
    description: 'A fitness platform that provides workout videos, tools, articles, and tailored health resources.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: fitclub,
    liveLink: 'https://fitclub2507.netlify.app/',
    githubLink: 'https://github.com/FARHAN-2507/FITCLUB',
  },
  {
    title: 'Face Recognition Attendance System',
    description: 'A smart attendance system using face recognition for secure and automated student authentication.',
    tags: ['Python', 'OpenCV', 'TensorFlow'],
    image: frs,
    liveLink: 'https://frs2507.netlify.app/',
    githubLink: 'https://github.com/FARHAN-2507/face-Attendance-System-web-app-/tree/main/my-app',
  },
  {
    title: 'Symptom Checker Chatbot',
    description: 'An AI-based chatbot that diagnoses possible conditions and suggests remedies based on user-reported symptoms.',
    tags: ['NLP', 'Machine Learning', 'JavaScript'],
    image: charbot,
    liveLink: '',
    githubLink: 'https://github.com/FARHAN-2507/twilio-symptom-checker-',
  },
  {
    title: 'Touch n Shine Website',
    description: 'A user-friendly salon website that allows customers to schedule appointments and enables administrators to oversee services.',
    tags: ['MERN Stack', 'Responsive Design'],
    image: tns,
    liveLink: 'https://touchnshine.netlify.app/',
    githubLink: 'https://github.com/FARHAN-2507/touchnshine',
  },
  {
    title: 'Keynest',
    description: 'A website designed as a template for property dealers to manage and showcase properties to users.',
    tags: ['JavaScript', 'Vite', 'Bootstrap'],
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
    liveLink: 'https://keynest-2507.netlify.app/',
    githubLink: 'https://github.com/FARHAN-2507/keynest',
  },
  {
    title: 'Rasoi Record',
    description: 'A real-time web application to log, monitor, and analyze food wastage in restaurants or hostels.',
    tags: ['React.js', 'Firebase', 'Node.js'],
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
    liveLink: 'https://rasoirecord.netlify.app/',
    githubLink: 'https://github.com/FARHAN-2507/Rasoi-Record',
  },
];

const allTags = ['All', 'HTML', 'CSS', 'JavaScript', 'Python', 'NLP', 'Machine Learning', 'React.js', 'MERN Stack', 'Vite'];

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter((p) => p.tags.includes(filter));

  return (
    <section id="projects" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="section-title font-heading text-black">My Projects</h2>
          <p className="text-gray-500 mt-1">Showcasing my work in web applications and AI solutions.</p>
          <div className="w-20 h-1 bg-yellow mx-auto mt-2" />
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className={`px-4 py-1 rounded-full text-sm font-medium transition-colors ${
                filter === tag
                  ? 'bg-black text-yellow'
                  : 'bg-white border border-black text-black hover:bg-black hover:text-yellow'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div key={index} className="bg-gray-50 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-40 object-cover"
                />
              ) : (
                <div className="h-40 bg-gray-200 flex items-center justify-center text-6xl">
                  📁
                </div>
              )}
              <div className="p-5">
                <h3 className="font-heading font-semibold text-lg text-black mb-2">{project.title}</h3>
                <p className="text-sm text-gray-500 mb-3">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="px-2 py-0.5 bg-white border border-gray-200 rounded text-xs text-gray-600">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-4 py-2 rounded-full bg-black text-yellow text-sm font-semibold hover:bg-yellow hover:text-black transition-all"
                    >
                      Live Demo
                    </a>
                  )}
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-4 py-2 rounded-full border border-black text-black text-sm font-semibold hover:bg-black hover:text-yellow transition-all"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
