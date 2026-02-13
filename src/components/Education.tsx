import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";

const education = [
  {
    degree: "MSc in Cyber Security",
    school: "De Montfort University",
    period: "2025 - 2026",
    location: "Leicester, UK",
    details: "IELTS: 7.0 (CEFR Level C1)",
    current: true,
  },
  {
    degree: "Bachelor's of Engineering in Computer Science and Engineering",
    school: "St. Xavier's Catholic College of Engineering",
    period: "2019 - 2023",
    location: "Nagercoil, India",
    details: "Cum. GPA: 8.2 / 10",
    current: false,
  },
];

const Education = () => {
  return (
    <section id="education" className="relative bg-secondary/20">
      <div className="section-container">
        <div className="text-center mb-16">
          <p className="text-primary font-mono text-sm mb-4 animate-fade-up">
            // Academic Background
          </p>
          <h2 className="text-4xl md:text-5xl font-bold animate-fade-up animation-delay-100">
            <span className="gradient-text">Education</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {education.map((edu, index) => (
            <div
              key={edu.school}
              className="card-gradient p-8 rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300 relative overflow-hidden animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {edu.current && (
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                    In Progress
                  </span>
                </div>
              )}

              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-7 h-7 text-primary" />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-1">
                    {edu.degree}
                  </h3>
                  <p className="text-lg text-muted-foreground mb-3">
                    {edu.school}
                  </p>

                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4 text-primary" />
                      {edu.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-primary" />
                      {edu.location}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <Award className="w-4 h-4 text-primary" />
                    <span className="text-foreground font-medium">{edu.details}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
