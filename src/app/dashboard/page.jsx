"use client";
import { useState } from "react";

export default function Dashboard() {
  const [keyword, setKeyword] = useState("");
  const [blog, setBlog] = useState("");
  const [loading, setLoading] = useState(false);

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
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>

      <input
        className="border p-3 w-full mb-4"
        placeholder="Enter blog keyword"
        onChange={(e) => setKeyword(e.target.value)}
      />

      <button
        onClick={generateBlog}
        className="bg-purple-600 text-white px-6 py-2 rounded"
      >
        {loading ? "Generating..." : "Generate Blog"}
      </button>

      {blog && (
        <div className="mt-8 max-w-4xl mx-auto bg-gray-900 text-gray-100 p-8 rounded-xl shadow-lg">
          <article className="prose prose-invert max-w-none">
            <pre className="whitespace-pre-wrap font-sans text-base leading-7">
              {blog}
            </pre>
          </article>
        </div>
      )}

    </div>
  );
}
