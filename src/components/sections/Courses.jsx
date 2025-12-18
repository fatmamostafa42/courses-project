import * as React from "react";

export default function Courses() {
  const courseCategories = [
    {
      name: "Featured",
      courses: [
        "Ut Sed Eros",
        "Curabitur Egestas",
        "Quisque Conseq...",
        "Cras Convallis",
        "Vestibulum fauci...",
      ],
    },
    {
      name: "Popular",
      courses: [
        "Ut Sed Eros",
        "Vestibulum faucibu",
        "Quisque a Consequat",
        "Cras Convallis",
        "Vestibulum faucibu",
      ],
    },
    {
      name: "Latest",
      courses: [
        "Ut Sed Eros",
        "Curabitur Egestas",
        "Quisque Consequat",
        "Cras Convallis",
        "Vestibulum faucibu",
      ],
    },
    {
      name: "Trending",
      courses: [
        "Ut Sed Eros",
        "Vestibulum faucibu",
        "Aenean Facilisis",
        "Cras Convallis",
        "Vestibulum faucibu",
      ],
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Explore Course
        </h2>
        <p className="text-muted-foreground mb-12">
          Ut sed eros finibus, placerat orci id, dapibus.
        </p>

        <div className="space-y-12">
          {courseCategories.map((category, idx) => (
            <div key={idx}>
              <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center justify-between">
                {category.name}
                <a
                  href="#"
                  className="text-primary text-sm font-normal hover:underline"
                >
                  See all
                </a>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
                {category.courses.map((course, courseIdx) => (
                  <div
                    key={courseIdx}
                    className="bg-primary/5 rounded-xl p-4 hover:shadow-md transition cursor-pointer"
                  >
                    <div className="bg-primary/20 rounded-lg aspect-square mb-4 flex items-center justify-center">
                      <span className="text-3xl">📖</span>
                    </div>
                    <p className="text-foreground font-medium text-sm line-clamp-2">
                      {course}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
