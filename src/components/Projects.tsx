'use client';

import Link from 'next/link';
import { useInView } from '@/hooks/useInView';

export default function Projects() {
  const { ref, isInView } = useInView();
  const projects = [
    {
      title: 'TMĐT Bán Xe Máy Điện',
      role: 'FRONTEND / FULLSTACK (2025-2026)',
      description:
        'Website thương mại điện tử mua bán xe máy điện TAILG. Tích hợp xem sản phẩm 3D (Three Fiber), giỏ hàng, thanh toán.',
      tech: ['Next.js', 'Tailwind', 'Strapi', 'PostgreSQL'],
      demoLink: 'https://www.xedienducduy.id.vn/',
      
    },
    {
      title: 'Quản lý kinh doanh nhà sách',
      role: 'FULLSTACK (2024-2025)',
      description:
        'Hệ thống mua bán, tìm kiếm sách/tác giả.v.v., Phân quyền Admin/User/Nhân viên.',
      tech: ['ASP.NET MVC 5', 'MySQL'],
      demoLink: '',
      githubLink: '',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900 transition-colors" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`text-4xl font-bold text-gray-900 dark:text-white mb-12 ${isInView ? 'animate-fade-in-down' : 'opacity-0'}`}>
          Dự án tiêu biểu
        </h2>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`bg-gray-50 dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700 hover:shadow-2xl dark:hover:shadow-2xl transition-all hover:scale-102 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 font-semibold mt-1">
                    {project.role}
                  </p>
                </div>
              </div>

              <p className="text-gray-700 dark:text-gray-300 mb-4">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm px-3 py-1 rounded-full transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                {project.demoLink && (
                  <Link
                    href={project.demoLink}
                    target="_blank"
                    className="text-blue-600 dark:text-blue-400 font-semibold hover:underline hover:text-blue-700 dark:hover:text-blue-300 transition-colors transform hover:scale-110"
                  >
                    Demo
                  </Link>
                )}
                {project.githubLink && (
                  <Link
                    href={project.githubLink}
                    target="_blank"
                    className="text-blue-600 dark:text-blue-400 font-semibold hover:underline hover:text-blue-700 dark:hover:text-blue-300 transition-colors transform hover:scale-110"
                  >
                    GitHub
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
