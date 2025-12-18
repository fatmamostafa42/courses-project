import * as React from "react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-primary/5 to-white py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Studying Online is now much easier
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              TOTC is an interesting platform that will teach you in more an
              interactive way
            </p>

            {/* Stats Box */}
            <div className="bg-primary text-primary-foreground rounded-2xl p-6 mb-8 inline-block">
              <div className="text-4xl font-bold">250k</div>
              <div className="text-sm">Assisted Student</div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-opacity-90 transition font-semibold">
                Join for free
              </button>
              <button className="border-2 border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary/5 transition font-semibold">
                Watch how it works
              </button>
            </div>
          </div>

          {/* Right Image/Content */}
          <div className="bg-primary/10 rounded-3xl aspect-square flex items-center justify-center">
            <div className="text-center">
              <div className="bg-white rounded-full w-32 h-32 mx-auto mb-4 flex items-center justify-center shadow-lg">
                <div className="text-6xl">👨‍💼</div>
              </div>
              <p className="text-foreground font-semibold mt-4">
                Professional Instructor
              </p>
            </div>
          </div>
        </div>

        {/* Admission Card */}
        <div className="mt-16 bg-accent/10 border-l-4 border-accent rounded-xl p-6 max-w-xl">
          <div className="flex items-center gap-4">
            <div className="text-3xl">✅</div>
            <div>
              <h3 className="font-semibold text-foreground">Congratulations</h3>
              <p className="text-muted-foreground">Your admission completed</p>
            </div>
          </div>

          <div className="mt-6 bg-white rounded-lg p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">
                User Experience Class
              </p>
              <p className="font-semibold text-foreground">Today at 12.00 PM</p>
            </div>
            <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-opacity-90 transition">
              Join Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
