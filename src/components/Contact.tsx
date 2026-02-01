'use client';

import Link from 'next/link';
import { useInView } from '@/hooks/useInView';

export default function Contact() {
  const { ref, isInView } = useInView();
  return (
    <>
      {/* Contact Section */}
      <section id="contact" className="py-12 sm:py-20 bg-gray-50 dark:bg-gray-900 transition-colors" ref={ref}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-4xl font-bold text-gray-900 dark:text-white mb-12 ${isInView ? 'animate-fade-in-down' : 'opacity-0'}`}>
            Liên hệ
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
            {/* Contact Info */}
            <div className={`${isInView ? 'animate-fade-in-left' : 'opacity-0'}`}>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Thông tin liên hệ
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Sẵn sàng trao đổi về cơ hội thực tập và làm việc.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3 hover:translate-x-2 transition-transform">
                  <span className="text-blue-600 dark:text-blue-400 font-semibold min-w-fit">
                    Email:
                  </span>
                  <a
                    href="mailto:ln32587@gmail.com"
                    className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors break-all"
                  >
                    vinhphaths09@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3 hover:translate-x-2 transition-transform">
                  <span className="text-blue-600 dark:text-blue-400 font-semibold min-w-fit">
                    Điện thoại:
                  </span>
                  <a
                    href="tel:+840916492241"
                    className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    0839102593
                  </a>
                </div>
                <div className="flex items-center gap-3 hover:translate-x-2 transition-transform">
                  <span className="text-blue-600 dark:text-blue-400 font-semibold min-w-fit">
                    Địa chỉ:
                  </span>
                  <p className="text-gray-700 dark:text-gray-300">
                    Cà Mau / Cần Thơ
                  </p>
                </div>
              </div>

              {/* QR Code */}
              <div className="mt-8">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  Quét QR để lưu thông tin / truy cập Web:
                </p>
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://forms.gle/CCPTcEHDqBERDErx8"
                  alt="QR Code"
                  className="w-40 h-40"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div className={`${isInView ? 'animate-fade-in-right' : 'opacity-0'}`} style={{animationDelay: '0.1s'}}>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Gửi tin nhắn (Google Form)
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Điền thông tin vào form dưới đây để liên hệ với tôi:
              </p>

              <Link
                href="https://forms.gle/RoJhFaDoKrRDXVrc8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 hover:shadow-lg hover:scale-105 transition-all duration-300 animate-bounce-in"
              >
                Mở Google Form
              </Link>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                *Form sẽ mở trong tab mới để đảm bảo bảo mật.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <p className="text-gray-400 mb-4 md:mb-0 hover:text-white transition-colors">
              © 2026 Lê Vĩnh Phát. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex gap-6">
              <a
                href="https://www.facebook.com/phat.vinh.1234"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white hover:scale-125 transition-all duration-300 transform"
                title="Facebook"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://github.com/Phat1072"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white hover:scale-125 transition-all duration-300 transform"
                title="GitHub"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/l%C3%AA-v%C4%A9nh-ph%C3%A1t-4510633aa/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white hover:scale-125 transition-all duration-300 transform"
                title="LinkedIn"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.05-8.81 0-9.728h3.554v1.375c.427-.659 1.191-1.594 2.898-1.594 2.117 0 3.704 1.38 3.704 4.342v5.605zM5.337 9.433c-1.144 0-1.915-.762-1.915-1.715 0-.952.77-1.715 1.959-1.715 1.188 0 1.914.763 1.939 1.715 0 .953-.751 1.715-1.983 1.715zm1.946 11.019H3.391V9.724h3.892v10.728zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
