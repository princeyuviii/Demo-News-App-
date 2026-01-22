import React, { useEffect, useState } from "react";

export default function News() {
  const [newsData, setNewsData] = useState([]);
  const [search, setSearch] = useState("trending");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function getData() {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        `https://newsapi.org/v2/everything?q=${search}&language=en&sortBy=publishedAt&apiKey=7c76485379904ef6b42e9b38b7a58044`,
      );

      if (!res.ok) {
        throw new Error("Failed to fetch news");
      }

      const data = await res.json();
      setNewsData(data.articles || []);
    } catch (err) {
      setError("Unable to load news. Try again.");
      setNewsData([]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const value = e.target.search.value.trim();
    if (!value) return;
    setSearch(value);
  }

  useEffect(() => {
    getData();
  }, [search]);

  return (
    <div className="min-h-screen bg-slate-100 pt-16">
      {/* Header */}
      <div className="bg-linear-to-r from-sky-500 to-indigo-600 text-white px-6 py-20 text-center">
        <h2 className="text-4xl font-extrabold tracking-tight">Latest News</h2>

        <div className="mt-8 flex justify-center">
          <form
            onSubmit={handleSubmit}
            className="flex w-full max-w-xl overflow-hidden rounded-full bg-white shadow-lg"
          >
            <input
              type="text"
              name="search"
              placeholder="Search news..."
              className="flex-1 px-6 py-3 text-gray-700 outline-none"
            />
            <button
              type="submit"
              className="bg-indigo-600 px-8 font-semibold text-white transition hover:bg-indigo-700 active:bg-indigo-800"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-6 py-10">
        {loading && (
          <p className="text-center text-lg font-medium text-gray-600">
            Loading news…
          </p>
        )}

        {error && (
          <p className="text-center font-semibold text-red-600">{error}</p>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {newsData.map((n, index) => (
              <div
                key={n.url || index}
                className="flex h-115 flex-col overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                <img
                  src={n.urlToImage || "https://via.placeholder.com/400x250"}
                  alt={n.title}
                  className="h-56 w-full object-cover"
                />

                <div className="flex flex-1 flex-col p-4">
                  <h3 className="mb-2 line-clamp-2 text-lg font-bold text-gray-800">
                    {n.title}
                  </h3>

                  <p className="line-clamp-3 text-sm text-gray-600">
                    {n.description}
                  </p>

                  <a
                    href={n.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-block text-sm font-semibold text-indigo-600 hover:underline"
                  >
                    Read more →
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
