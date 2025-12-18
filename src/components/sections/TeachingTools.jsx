import * as React from "react";

export default function TeachingTools() {
  const tools = [
    {
      title: "Class Management Tools for Educators",
      description:
        "Class provides tools to help run and manage the class such as Class Roster, Attendance, and more. With the Gradebook, teachers can review and grade tests and quizzes in real-time.",
      features: [
        "📋 Class Roster",
        "✓ Real-time Grading",
        "📊 Attendance Tracking",
      ],
      icon: "📚",
    },
    {
      title: "Assessments & Quizzes",
      description:
        "Easily launch live assignments, quizzes, and tests. Student results are automatically entered in the online gradebook.",
      features: ["✓ Live Quizzes", "📝 Auto-grading", "📈 Progress Tracking"],
      icon: "📝",
    },
    {
      title: "One-on-One Discussions",
      description:
        "Teachers and teacher assistants can talk with students privately without leaving the learning environment.",
      features: [
        "💬 Private Messaging",
        "👥 Real-time Chat",
        "🔒 Secure Communication",
      ],
      icon: "💭",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Tools For Teachers And Learners
        </h2>
        <p className="text-lg text-muted-foreground mb-16 max-w-2xl">
          Class has a dynamic set of teaching tools built to be deployed and
          used during class.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {tools.map((tool, index) => (
            <div key={index} className="bg-primary/5 rounded-2xl p-8">
              <div className="text-5xl mb-4">{tool.icon}</div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                {tool.title}
              </h3>
              <p className="text-muted-foreground mb-6">{tool.description}</p>
              <div className="space-y-2">
                {tool.features.map((feature, idx) => (
                  <p
                    key={idx}
                    className="text-sm text-foreground flex items-center gap-2"
                  >
                    {feature}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="text-primary font-semibold hover:underline">
            See more features →
          </button>
        </div>
      </div>
    </section>
  );
}
