"use client";
import Link from "next/link";
import { useState } from "react";
import { useTheme } from "../components/ThemeProvider";

export default function Home() {
  const { theme, toggleTheme, mounted } = useTheme();
  const [showModal, setShowModal] = useState(false);

  // Prevent hydration mismatch by not rendering toggle until mounted
  if (!mounted) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            AI Blog Generator
          </h1>
          <Link
            href="/login"
            className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all shadow-md"
          >
            Get Started
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 transition-colors duration-200 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-pulse"></div>
      <div className="absolute -bottom-32 right-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-pulse animation-delay-2000"></div>
      <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15 dark:opacity-5 animate-pulse animation-delay-4000"></div>

      {/* Theme Toggle Button */}
      <button
        onClick={toggleTheme}
        className="absolute top-8 right-8 p-3 rounded-full bg-white dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 transition-all duration-200 shadow-lg hover:shadow-2xl backdrop-blur-md bg-opacity-80 dark:bg-opacity-80 border border-gray-200 dark:border-slate-700 z-10"
        aria-label="Toggle theme"
      >
        {theme === "light" ? (
          // Moon icon for dark mode
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-gray-800 dark:text-gray-200 transition-transform duration-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
            />
          </svg>
        ) : (
          // Sun icon for light mode
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-gray-800 dark:text-gray-200 transition-transform duration-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
        )}
      </button>

      {/* Main Content */}
      <div className="relative z-10 h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center rounded-full bg-white dark:bg-slate-800 px-4 py-2 text-sm font-medium text-blue-600 dark:text-blue-400 shadow-md border border-blue-200 dark:border-slate-700">
            ✨ Powered by Advanced AI
          </div>

          {/* Main Title */}
          <h1 className="text-6xl sm:text-7xl md:text-8xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent mb-6 transition-all duration-500 animate-fade-in leading-tight">
            AI Blog Generator
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-4 font-light leading-relaxed transition-colors duration-200">
            Create stunning, engaging blog posts in seconds with the power of artificial intelligence
          </p>

          {/* Description */}
          <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mb-12 max-w-2xl mx-auto transition-colors duration-200">
            From ideation to publication, harness cutting-edge AI technology to transform your thoughts into compelling content that captivates your audience.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
            <Link
              href="/login"
              className="group relative inline-flex items-center justify-center px-8 sm:px-10 py-4 text-base sm:text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-xl transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-105 active:scale-95 dark:from-blue-500 dark:to-blue-600 dark:hover:from-blue-600 dark:hover:to-blue-700"
            >
              <span className="relative z-10">Get Started Now</span>
              <span className="absolute inset-0 rounded-xl bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></span>
            </Link>

            <button
              onClick={() => setShowModal(true)}
              className="group relative inline-flex items-center justify-center px-8 sm:px-10 py-4 text-base sm:text-lg font-semibold text-gray-700 dark:text-gray-200 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg border border-gray-300 dark:border-slate-700 transform hover:scale-105 active:scale-95"
            >
              <span className="relative z-10">Learn More</span>
              <span className="absolute inset-0 rounded-xl bg-black opacity-0 group-hover:opacity-5 transition-opacity duration-300"></span>
            </button>
          </div>

          {/* Feature Pills */}
          <div className="mt-16 flex flex-wrap gap-4 justify-center">
            {["⚡ Lightning Fast", "🤖 AI Powered", "✍️ SEO Optimized", "🎨 High Quality"].map(
              (feature, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-800 shadow-sm border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 text-sm font-medium hover:shadow-md transition-all duration-200"
                >
                  {feature}
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* Gradient overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-slate-900 to-transparent pointer-events-none"></div>

      {/* Learn More Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-700 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 flex items-center justify-between p-6 border-b border-slate-700 bg-slate-800/80 backdrop-blur">
              <h2 className="text-2xl font-bold text-white">About AI Blog Generator</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-white transition-colors p-2"
              >
                ✕
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-8 space-y-8">
              {/* Overview */}
              <div>
                <h3 className="text-xl font-bold text-blue-400 mb-3">✨ What is AI Blog Generator?</h3>
                <p className="text-slate-300 leading-relaxed">
                  AI Blog Generator is a cutting-edge platform powered by advanced artificial intelligence that transforms your ideas into fully-formed, engaging blog posts in seconds. Whether you're a content creator, marketer, or entrepreneur, our tool simplifies the content creation process and saves you valuable time.
                </p>
              </div>

              {/* Key Features */}
              <div>
                <h3 className="text-xl font-bold text-purple-400 mb-4">🚀 Key Features</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { icon: "⚡", title: "Lightning Fast", desc: "Generate complete blog posts in seconds" },
                    { icon: "🤖", title: "AI Powered", desc: "Advanced AI technology for quality content" },
                    { icon: "✍️", title: "SEO Optimized", desc: "Built-in SEO optimization for better rankings" },
                    { icon: "🎨", title: "High Quality", desc: "Professional, engaging, well-structured content" },
                    { icon: "📱", title: "User Friendly", desc: "Intuitive interface for everyone" },
                    { icon: "💾", title: "Easy Export", desc: "Download and publish with one click" },
                  ].map((feature, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-700/50 border border-slate-600 rounded-lg p-4 hover:border-blue-500 transition-colors"
                    >
                      <p className="text-2xl mb-2">{feature.icon}</p>
                      <p className="font-semibold text-white mb-1">{feature.title}</p>
                      <p className="text-slate-400 text-sm">{feature.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* How It Works */}
              <div>
                <h3 className="text-xl font-bold text-pink-400 mb-4">🎯 How It Works</h3>
                <div className="space-y-3">
                  {[
                    "1. Enter your blog topic or keyword",
                    "2. Click 'Generate Blog' and let AI do the work",
                    "3. Review the generated content",
                    "4. Download as text or publish directly",
                  ].map((step, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-slate-300">
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                      <p>{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div>
                <h3 className="text-xl font-bold text-green-400 mb-3">💡 Why Choose Us?</h3>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex gap-2">
                    <span>✓</span> <span>Save hours of content creation time every week</span>
                  </li>
                  <li className="flex gap-2">
                    <span>✓</span> <span>Maintain consistent quality and tone across your blog</span>
                  </li>
                  <li className="flex gap-2">
                    <span>✓</span> <span>Improve SEO rankings with AI-optimized content</span>
                  </li>
                  <li className="flex gap-2">
                    <span>✓</span> <span>Perfect for beginners and experienced writers alike</span>
                  </li>
                  <li className="flex gap-2">
                    <span>✓</span> <span>Affordable solution for content teams of all sizes</span>
                  </li>
                </ul>
              </div>

              {/* CTA */}
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-center">
                <p className="text-white mb-4">Ready to revolutionize your content creation?</p>
                <Link
                  href="/login"
                  onClick={() => setShowModal(false)}
                  className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-slate-100 transition-colors"
                >
                  Get Started Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
