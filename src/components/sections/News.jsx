import * as React from "react";

export default function News() {
  const newsArticles = [
    {
      category: "PRESS RELEASE",
      title:
        "Class Technologies Inc. Closes $30 Million Series A Financing to Meet High Demand",
      excerpt: "Class Technologies Inc., the company that created Class,...",
      image: "📰",
    },
    {
      category: "NEWS",
      title:
        "Zoom's earliest investors are betting millions on a better Zoom for schools",
      excerpt:
        "Zoom was never created to be a consumer product. Nonetheless, the...",
      image: "📺",
    },
    {
      category: "NEWS",
      title:
        "Class adds $30 million to its balance sheet for a Zoom-friendly edtech solution",
      excerpt:
        "Former Blackboard CEO Raises $16M to Bring LMS Features to Zoom Classrooms",
      image: "💼",
    },
    {
      category: "NEWS",
      title:
        "This year, investors have reaped big financial returns from betting on Zoom",
      excerpt:
        "Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively...",
      image: "📈",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Lastest News and Resources
        </h2>
        <p className="text-muted-foreground mb-12">
          See the developments that have occurred to TOTC in the world
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Featured Article */}
          <div className="md:col-span-2 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl overflow-hidden md:flex">
            <div className="flex-1 p-8">
              <p className="text-primary font-semibold text-sm mb-3">
                {newsArticles[0].category}
              </p>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                {newsArticles[0].title}
              </h3>
              <p className="text-muted-foreground mb-6">
                {newsArticles[0].excerpt}
              </p>
              <button className="text-primary font-semibold hover:underline">
                Read more →
              </button>
            </div>
            <div className="md:w-48 flex items-center justify-center p-8">
              <div className="text-6xl">{newsArticles[0].image}</div>
            </div>
          </div>

          {/* News Grid */}
          {newsArticles.slice(1).map((article, index) => (
            <div
              key={index}
              className="bg-primary/5 rounded-2xl p-6 hover:shadow-lg transition"
            >
              <div className="text-4xl mb-4">{article.image}</div>
              <p className="text-primary font-semibold text-sm mb-2">
                {article.category}
              </p>
              <h4 className="text-lg font-bold text-foreground mb-3">
                {article.title}
              </h4>
              <p className="text-sm text-muted-foreground">{article.excerpt}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="text-primary font-semibold hover:underline">
            Read more news →
          </button>
        </div>
      </div>
    </section>
  );
}
