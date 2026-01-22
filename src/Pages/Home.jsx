import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="pt-16 min-h-screen bg-slate-100">
      {/* Hero */}
      <section className="bg-linear-to-r from-sky-500 to-indigo-600 text-white">
        <div className="mx-auto max-w-7xl px-6 py-28 text-center">
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
            Your Daily Window to the World
          </h1>
          <p className="mx-auto mt-8 max-w-3xl text-lg text-indigo-100">
            Discover breaking news, in-depth stories, and trending topics across
            technology, business, sports, health, and global affairs — curated
            for clarity and speed.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link
              to="/news"
              className="rounded-full bg-white px-10 py-4 font-semibold text-indigo-600 transition hover:bg-indigo-100"
            >
              Explore Latest News
            </Link>
            <Link
              to="/news"
              className="rounded-full border border-white px-10 py-4 font-semibold transition hover:bg-white hover:text-indigo-600"
            >
              Search Topics
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-8 text-center sm:grid-cols-3">
            <div>
              <h3 className="text-4xl font-extrabold text-indigo-600">24×7</h3>
              <p className="mt-2 text-gray-600">
                Continuous updates from global sources
              </p>
            </div>
            <div>
              <h3 className="text-4xl font-extrabold text-indigo-600">100+</h3>
              <p className="mt-2 text-gray-600">Trusted publishers worldwide</p>
            </div>
            <div>
              <h3 className="text-4xl font-extrabold text-indigo-600">Fast</h3>
              <p className="mt-2 text-gray-600">
                Optimized for speed and readability
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="text-center text-4xl font-bold text-gray-800">
          Why Use This Platform?
        </h2>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            title="Real-Time News"
            desc="Articles are fetched live, ensuring you never miss breaking developments."
          />
          <FeatureCard
            title="Smart Search"
            desc="Instantly filter news using keywords and topics that matter to you."
          />
          <FeatureCard
            title="Clean Reading Experience"
            desc="Minimal UI designed to keep your focus on the content, not distractions."
          />
          <FeatureCard
            title="Responsive Design"
            desc="Optimized for desktop, tablet, and mobile devices."
          />
          <FeatureCard
            title="Global Coverage"
            desc="Access stories from technology hubs, financial centers, and world events."
          />
          <FeatureCard
            title="Scalable Architecture"
            desc="Built with modern React patterns and clean component separation."
          />
        </div>
      </section>

      {/* How it works */}
      <section className="bg-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <h2 className="text-center text-4xl font-bold">How It Works</h2>

          <div className="mt-16 grid gap-12 sm:grid-cols-3">
            <Step
              step="01"
              title="Search or Browse"
              desc="Use keywords or explore trending topics to discover relevant articles."
            />
            <Step
              step="02"
              title="Read & Explore"
              desc="Scan summaries or dive into full articles from trusted sources."
            />
            <Step
              step="03"
              title="Stay Updated"
              desc="Refresh anytime to get the latest stories as they happen."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-linear-to-r from-sky-500 to-indigo-600 text-white">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center">
          <h2 className="text-4xl font-extrabold">Start Exploring Today</h2>
          <p className="mx-auto mt-6 max-w-2xl text-indigo-100">
            Whether you want breaking headlines or deep reads, this platform
            keeps you informed without clutter.
          </p>

          <Link
            to="/news"
            className="mt-10 inline-block rounded-full bg-white px-12 py-4 font-semibold text-indigo-600 transition hover:bg-indigo-100"
          >
            Go to News
          </Link>
        </div>
      </section>
    </div>
  );
}

/* Helper components */

function FeatureCard({ title, desc }) {
  return (
    <div className="rounded-2xl bg-white p-8 shadow-md transition hover:shadow-xl">
      <h3 className="mb-3 text-xl font-bold text-gray-800">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}

function Step({ step, title, desc }) {
  return (
    <div className="text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-lg font-bold">
        {step}
      </div>
      <h3 className="mb-2 text-xl font-semibold">{title}</h3>
      <p className="text-gray-300">{desc}</p>
    </div>
  );
}
