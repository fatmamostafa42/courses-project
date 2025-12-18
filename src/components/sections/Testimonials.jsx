import * as React from "react";

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold mb-2">TESTIMONIAL</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What They Say?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-4">
            TOTC has got more than 100k positive ratings from our users around
            the world. Some of the students and teachers were greatly helped by
            the Skilline.
          </p>
          <p className="text-foreground">
            Are you too? Please give your assessment
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="bg-white rounded-2xl p-8 md:p-12 max-w-2xl mx-auto shadow-lg mb-8">
          <div className="flex gap-4 items-start mb-6">
            <div className="text-3xl flex-shrink-0">⭐</div>
            <div className="flex-1">
              <p className="text-foreground text-lg mb-4 leading-relaxed">
                "Thank you so much for your help. It's exactly what I've been
                looking for. You won't regret it. It really saves me time and
                effort. TOTC is exactly what our business has been lacking."
              </p>
              <div>
                <p className="font-semibold text-foreground">Gloria Rose</p>
                <p className="text-sm text-muted-foreground">
                  12 reviews at Yelp
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Assessment Input */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <textarea
              placeholder="Write your assessment"
              className="w-full border border-border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              rows={5}
            />
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-opacity-90 transition font-semibold mt-4">
              Submit Assessment
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
