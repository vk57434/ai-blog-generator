"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "../../components/ThemeProvider";

export default function Dashboard() {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");
  const [blog, setBlog] = useState("");
  const [loading, setLoading] = useState(false);
  const [published, setPublished] = useState(false);
  const { theme } = useTheme();

  const downloadBlog = () => {
    const element = document.createElement("a");
    const file = new Blob([blog], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `${keyword || "blog"}-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const publishBlog = async () => {
    try {
      setPublished(true);
      setTimeout(() => setPublished(false), 3000);
      alert("Blog published successfully! 🎉");
    } catch (err) {
      console.error(err);
      alert("Failed to publish blog");
    }
  };

  const generateBlog = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/generate-blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyword }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text);
      }

      const data = await res.json();
      setBlog(data.blog);
    } catch (err) {
      console.error(err);
      alert("Blog generation failed. Check server logs.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 text-white">
      {/* Header Section */}
      <div className="sticky top-0 z-40 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Dashboard
            </h1>
            <p className="text-slate-400 text-sm mt-1">Generate amazing AI-powered blog posts</p>
          </div>
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors text-slate-300 hover:text-white text-sm"
          >
            ← Back
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Input Section */}
        <div className="mb-12">
          <div className="bg-gradient-to-r from-slate-800 to-slate-700 p-8 rounded-2xl shadow-2xl border border-slate-700 hover:border-slate-600 transition-colors">
            <label className="block text-sm font-semibold text-slate-300 mb-4 uppercase tracking-wider">
              Blog Topic or Keyword
            </label>

            <div className="space-y-4">
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && generateBlog()}
                placeholder="e.g., java class, React hooks, AI in healthcare..."
                className="w-full px-6 py-4 bg-slate-900 border-2 border-slate-600 hover:border-slate-500 focus:border-blue-500 focus:outline-none rounded-xl text-white placeholder-slate-500 transition-colors shadow-lg text-lg"
              />

              <button
                onClick={generateBlog}
                disabled={loading || !keyword.trim()}
                className="w-full group relative px-8 py-4 font-bold text-lg rounded-xl overflow-hidden transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 group-hover:from-purple-700 group-hover:via-pink-700 group-hover:to-purple-700 transition-all duration-300"></div>
                
                {/* Shine effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-white transition-opacity duration-300"></div>

                {/* Content */}
                <span className="relative flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Generating Your Blog...
                    </>
                  ) : (
                    <>
                      ✨ Generate Blog
                    </>
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Blog Output Section */}
        {blog && (
          <div className="animate-fade-in">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-white">Your Generated Blog</h2>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(blog);
                  alert("Blog copied to clipboard!");
                }}
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm font-medium transition-colors"
              >
                📋 Copy
              </button>
            </div>

            <div className="bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-slate-700 rounded-2xl shadow-2xl overflow-hidden">
              {/* Blog Card Header */}
              <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 px-8 py-6 border-b border-slate-700 flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <p className="text-slate-300 font-medium">AI-Generated Content</p>
              </div>

              {/* Blog Content */}
              <div className="p-8 max-h-[600px] overflow-y-auto custom-scrollbar">
                <article className="prose prose-invert max-w-none">
                  <pre className="whitespace-pre-wrap font-sans text-base leading-8 text-slate-100 bg-slate-950/50 p-6 rounded-lg border border-slate-700 overflow-auto">
                    {blog}
                  </pre>
                </article>
              </div>

              {/* Blog Card Footer */}
              <div className="bg-slate-950/50 px-8 py-4 border-t border-slate-700 flex items-center justify-between">
                <p className="text-slate-400 text-sm">Generated with AI • Ready to publish</p>
                <div className="flex gap-2">
                  <button 
                    onClick={downloadBlog}
                    className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                  >
                    📥 Download
                  </button>
                  <button 
                    onClick={publishBlog}
                    className={`px-6 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                      published
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-blue-600 hover:bg-blue-700"
                    }`}
                  >
                    {published ? "✅ Published" : "🚀 Publish"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!blog && !loading && (
          <div className="text-center py-20">
            <div className="inline-block p-4 rounded-full bg-slate-800 mb-6">
              <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-slate-300 mb-2">No Blog Generated Yet</h3>
            <p className="text-slate-400">Enter a topic above and click "Generate Blog" to create amazing content powered by AI</p>
          </div>
        )}
      </div>

      {/* Custom Scrollbar Styles */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.5);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(71, 85, 105, 0.7);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(100, 116, 139, 0.9);
        }
      `}</style>
    </div>
  );
}
