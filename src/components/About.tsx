'use client';

import { useInView } from '@/hooks/useInView';

export default function About() {
  const { ref, isInView } = useInView();

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900 transition-colors" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`text-4xl font-bold text-gray-900 dark:text-white mb-12 ${isInView ? 'animate-fade-in-down' : 'opacity-0'}`}>Về bản thân</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Education */}
          <div className={`${isInView ? 'animate-fade-in-left' : 'opacity-0'}`}>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Học vấn</h3>
            <div className="space-y-6">
              <div className="border-l-4 border-blue-600 pl-4 hover:bg-blue-50 dark:hover:bg-gray-700 p-3 rounded transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                      Công nghệ thông tin
                    </h4>
                    <p className="text-blue-600 dark:text-blue-400 font-semibold">
                      Đại học Nam Cần Thơ
                    </p>
                  </div>
                  <span className="text-gray-600 dark:text-gray-400">2022 - 2026</span>
                </div>
                <p className="text-gray-600 dark:text-gray-400">GPA: 3.0 / 4.0</p>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Điểm nổi bật: Lập trình Web, CSDL, Giải thuật.
                </p>
              </div>
            </div>
          </div>

          {/* Activities */}
          <div className={`${isInView ? 'animate-fade-in-right' : 'opacity-0'}`} style={{animationDelay: '0.1s'}}>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Hoạt động</h3>
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  CLB HIT (2022 - 2026)
                </h4>
                <p className="text-gray-600 dark:text-gray-400">
                  Tham gia trao đổi kiến thức, code chung với bạn bè (leetcode,
                  mini projects).
                </p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Cộng đồng Online
                </h4>
                <p className="text-gray-600 dark:text-gray-400">
                  Active member tại F8, Cộng đồng Next.js Việt Nam.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
