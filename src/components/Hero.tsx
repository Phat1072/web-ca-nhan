'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useInView } from '@/hooks/useInView';

export default function Hero() {
  const { ref, isInView } = useInView();

  return (
    <section
      id="home"
      className="min-h-screen pt-24 sm:pt-32 pb-12 sm:pb-20 bg-gradient-to-br from-blue-50 dark:from-gray-900 to-indigo-100 dark:to-gray-800 flex items-center transition-colors"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center w-full">
        {/* Left Content */}
        <div className={`space-y-6 ${isInView ? 'animate-fade-in-left' : 'opacity-0'}`}>
          <div className="space-y-3">
            <p className="text-blue-600 dark:text-blue-400 text-lg font-semibold animate-fade-in-down">Xin chào, tôi là</p>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white my-4 animate-fade-in-down" style={{animationDelay: '0.1s'}}>
              Lê Vĩnh Phát
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-300 animate-fade-in-down" style={{animationDelay: '0.2s'}}>I'm a Frontend Developer</p>
          </div>

          <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            Sinh viên năm 4 Công nghệ thông tin - Đại học Nam Cần Thơ.
            Đam mê xây dựng các ứng dụng web đẹp mắt và hiệu quả.
            Sẵn sàng cho vị trí Thực tập sinh Frontend.
          </p>

          <div className="flex gap-4 pt-4 flex-wrap">
            <Link
              href="#contact"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 hover:shadow-lg hover:scale-105 transition-all duration-300 animate-fade-in-up"
              style={{animationDelay: '0.4s'}}
            >
              Liên hệ ngay
            </Link>
          </div>

          {/* Stats */}
          <div className="flex gap-8 pt-8 animate-slide-in-up" style={{animationDelay: '0.5s'}}>
            <div className="transform hover:scale-110 transition-transform duration-300">
              <p className="text-3xl font-bold text-gray-900 dark:text-white">3.0</p>
              <p className="text-gray-600 dark:text-gray-400">GPA</p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className={`flex justify-center ${isInView ? 'animate-fade-in-right' : 'opacity-0'}`}>
          <div className="relative w-80 h-80 rounded-full overflow-hidden border-4 border-blue-600 dark:border-blue-400 bg-gray-200 animate-float hover:animate-glow shadow-lg">
            <img
              src="https://ui-avatars.com/api/?name=Le+Vinh+Phat&background=111827&color=fff&rounded=true"
              alt="Lê Vĩnh Phát"
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
