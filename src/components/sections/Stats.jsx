import * as React from "react";

export default function Stats() {
  const stats = [
    { number: "15K+", label: "Students", icon: "👥" },
    { number: "75%", label: "Total success", icon: "📈" },
    { number: "35", label: "Main questions", icon: "❓" },
    { number: "26", label: "Chief experts", icon: "👨‍🏫" },
    { number: "16", label: "Years of experience", icon: "⏱️" },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-16">
          Our Success
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl mb-4">{stat.icon}</div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                {stat.number}
              </div>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Stats Description */}
        <div className="mt-16 bg-primary/5 rounded-xl p-8 max-w-2xl mx-auto">
          <p className="text-muted-foreground text-center">
            Ornare id fames interdum porttitor nulla turpis etiam. Diam vitae
            sollicitudin at nec nam et pharetra gravida. Adipiscing a quis
            ultrices eu ornare tristique vel nisl orci.
          </p>
        </div>
      </div>
    </section>
  );
}
