import { useState } from "react";
import * as React from "react";

export default function About() {
  const [activeTab, setActiveTab] = useState(
    "instructors",
  );

  return (
    <section className="py-16 md:py-24 bg-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              What is TOTC?
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              TOTC is a platform that allows educators to create online classes
              whereby they can store the course materials online; manage
              assignments, quizzes and exams; monitor due dates; grade results
              and provide students with feedback all in one place.
            </p>

            {/* Tabs */}
            <div className="flex gap-4 mb-8">
              <button
                onClick={() => setActiveTab("instructors")}
                className={`px-6 py-3 rounded-lg font-semibold transition ${
                  activeTab === "instructors"
                    ? "bg-primary text-primary-foreground"
                    : "bg-white text-foreground border border-border hover:bg-primary/10"
                }`}
              >
                FOR INSTRUCTORS
              </button>
              <button
                onClick={() => setActiveTab("students")}
                className={`px-6 py-3 rounded-lg font-semibold transition ${
                  activeTab === "students"
                    ? "bg-primary text-primary-foreground"
                    : "bg-white text-foreground border border-border hover:bg-primary/10"
                }`}
              >
                FOR STUDENTS
              </button>
            </div>

            {/* Tab Content */}
            <div className="mb-8">
              {activeTab === "instructors" && (
                <p className="text-foreground leading-relaxed">
                  Start a class today and manage everything from assignments to
                  grading in one secure platform.
                </p>
              )}
              {activeTab === "students" && (
                <p className="text-foreground leading-relaxed">
                  Enter access code and access all your courses, submit
                  assignments, and track your progress.
                </p>
              )}
            </div>

            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-opacity-90 transition font-semibold">
              Start a class today
            </button>
          </div>

          {/* Right - Features Box */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="text-4xl flex-shrink-0">🎓</div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    Enter access code
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Everything you can do in a physical classroom, you can do
                    with TOTC
                  </p>
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <p className="text-muted-foreground mb-4">
                  TOTC's school management software helps traditional and online
                  schools manage scheduling, attendance, payments and virtual
                  classrooms all in one secure cloud-based system.
                </p>
                <button className="text-primary font-semibold hover:underline">
                  Learn more →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
