import { Shield, Cloud, Server, Code2 } from "lucide-react";

const highlights = [
  { icon: Cloud, label: "Cloud Architecture", desc: "AWS Services Expert" },
  { icon: Shield, label: "Cyber Security", desc: "MSc in Progress" },
  { icon: Server, label: "DevOps", desc: "CI/CD & Automation" },
  { icon: Code2, label: "Backend Dev", desc: "Node.js & PostgreSQL" },
];

const About = () => {
  return (
    <section id="about" className="relative">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <p className="text-primary font-mono text-sm mb-4 animate-fade-up">
              // About Me
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-up animation-delay-100">
              Professional <span className="gradient-text">Profile</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6 animate-fade-up animation-delay-200">
              Motivated and technically skilled postgraduate student pursuing an{" "}
              <span className="text-foreground font-medium">MSc in Cyber Security</span>, 
              with a BEng (Hons) in Computer Science and over{" "}
              <span className="text-foreground font-medium">3 years of professional experience</span>{" "}
              in DevSecOps and backend development.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed animate-fade-up animation-delay-300">
              Proficient in AWS services, CI/CD pipelines, Docker, and server administration, 
              with hands-on expertise in Jenkins, GitLab, Node.js, and PostgreSQL. Seeking 
              opportunities to apply technical expertise in building secure, resilient, 
              and high-performance cloud infrastructure.
            </p>
          </div>

          {/* Right - Highlight Cards */}
          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div
                key={item.label}
                className={`card-gradient p-6 rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 animate-fade-up animation-delay-${(index + 2) * 100}`}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{item.label}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
