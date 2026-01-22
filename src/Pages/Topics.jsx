import React from "react";
import { Link } from "react-router-dom";

const TOPICS = [
  {
    title: "Technology",
    desc: "AI, startups, gadgets, software, and innovation.",
    query: "technology",
  },
  {
    title: "Business",
    desc: "Markets, companies, economy, and finance.",
    query: "business",
  },
  {
    title: "Sports",
    desc: "Scores, leagues, players, and major events.",
    query: "sports",
  },
  {
    title: "Health",
    desc: "Medical research, mental health, and wellness.",
    query: "health",
  },
  {
    title: "Science",
    desc: "Space, climate, discoveries, and research.",
    query: "science",
  },
  {
    title: "Politics",
    desc: "Government, policy, elections, and geopolitics.",
    query: "politics",
  },
  {
    title: "Entertainment",
    desc: "Movies, music, celebrities, and culture.",
    query: "entertainment",
  },
  {
    title: "World",
    desc: "Global affairs, conflicts, and international news.",
    query: "world",
  },
  {
    title: "Finance",
    desc: "Personal finance, crypto, and investments.",
    query: "finance",
  },
];

export default function Topics() {
  return (
    <div className="pt-16 min-h-screen bg-slate-100">
      {/* Header */}
      <section className="bg-linear-to-r from-sky-500 to-indigo-600 text-white">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center">
          <h1 className="text-5xl font-extrabold tracking-tight">
            Explore Topics
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-indigo-100">
            Choose a topic to discover the latest stories curated from trusted
            sources around the world.
          </p>
        </div>
      </section>

      {/* Topics Grid */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map((topic) => (
            <Link
              key={topic.title}
              to={`/news?topic=${topic.query}`}
              className="group rounded-2xl bg-white p-8 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <h3 className="mb-3 text-2xl font-bold text-gray-800 group-hover:text-indigo-600">
                {topic.title}
              </h3>
              <p className="text-gray-600">{topic.desc}</p>

              <span className="mt-6 inline-block text-sm font-semibold text-indigo-600">
                Explore →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 text-center">
          <h2 className="text-3xl font-bold">Want something specific?</h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-300">
            Use the search feature to find articles on any topic instantly.
          </p>
          <Link
            to="/news"
            className="mt-6 inline-block rounded-full bg-indigo-600 px-10 py-3 font-semibold transition hover:bg-indigo-700"
          >
            Go to News Search
          </Link>
        </div>
      </section>
    </div>
  );
}
