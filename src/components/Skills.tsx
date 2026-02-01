'use client';

import { useInView } from '@/hooks/useInView';

export default function Skills() {
  const { ref, isInView } = useInView();
  const skills = [
    { name: 'React/Next.js', level: 80 },
    { name: 'HTML/CSS', level: 80 },
    { name: 'JavaScript', level: 80 },
    { name: 'Tailwind CSS', level: 55 },
    { name: 'Node.js', level: 65 },
    { name: 'Java', level: 60 },
    { name: 'C#', level: 60 },
    { name: 'SQL Server', level: 65 },
    { name: 'Git/GitHub', level: 80 },
    { name: 'Docker', level: 60 },
    { name: 'UI/UX Design', level: 70 },
    { name: 'RESTful API', level: 75 },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`text-4xl font-bold text-gray-900 dark:text-white mb-12 ${isInView ? 'animate-fade-in-down' : 'opacity-0'}`}>
          Kỹ năng chuyên môn
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div key={skill.name} className={`bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md dark:shadow-lg transition-all hover:shadow-xl hover:scale-105 ${isInView ? 'animate-scale-in' : 'opacity-0'}`} style={{animationDelay: `${index * 0.1}s`}}>
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {skill.name}
                </h3>
                <span className="text-blue-600 dark:text-blue-400 font-bold">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-indigo-500 h-2 rounded-full transition-all duration-500 hover:shadow-lg"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
