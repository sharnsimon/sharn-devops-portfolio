import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    title: "DevOps Engineer",
    company: "Centizen, Inc.",
    period: "November 2024 - June 2025",
    location: "Tirunelveli, India",
    achievements: [
      "Automated backend and frontend deployments using Docker, ECS, Jenkins, and AWS, reducing manual effort by 40%",
      "Integrated SonarQube into Jenkins pipelines to enforce code quality and security checks, reducing post-deployment defects by 35%",
      "Designed scalable architectures using S3, CloudFront, Route 53, ECS, ACM, AWS WAF, API Gateway, improving application performance by 80%",
      "Built serverless workflows using AWS Lambda, API Gateway, SES, and SNS, enhancing deployment communication efficiency by 25%",
      "Reduced traffic bottlenecks by 40% and cloud costs by 35% by optimizing infrastructure configurations",
    ],
  },
  {
    title: "Backend Developer",
    company: "Centizen, Inc.",
    period: "February 2023 - October 2024",
    location: "Tirunelveli, India",
    achievements: [
      "Built and deployed a standalone email marketing web app using EJS, Node.js, and PostgreSQL",
      "Designed and integrated microservices using Nodemailer and third-party APIs, improving modularity and performance by 30%",
      "Optimized infrastructure by leveraging server-side rendering (EJS) to reduce hosting costs by 50%",
    ],
  },
  {
    title: "DevOps Intern",
    company: "Troniqs Rationale Technologies and Services (P) Ltd",
    period: "February 2022 - September 2022",
    location: "Nagercoil, India",
    achievements: [
      "Gained hands-on experience in AWS VPC, S3, EC2, RDS, CloudFront, and fundamental networking including subnetting and firewalls",
      "Mastered Linux commands, load balancing, auto scaling, and AWS services with Pulumi for infrastructure provisioning",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="relative bg-secondary/20">
      <div className="section-container">
        <div className="text-center mb-16">
          <p className="text-primary font-mono text-sm mb-4 animate-fade-up">
            // Career Journey
          </p>
          <h2 className="text-4xl md:text-5xl font-bold animate-fade-up animation-delay-100">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-px bg-border" />

          {experiences.map((exp, index) => (
            <div
              key={`${exp.company}-${exp.title}`}
              className={`relative mb-12 last:mb-0 ${
                index % 2 === 0 ? "md:pr-[50%] md:text-right" : "md:pl-[50%]"
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 top-0">
                <div className="timeline-dot" />
              </div>

              {/* Content Card */}
              <div
                className={`ml-8 md:ml-0 ${
                  index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                } card-gradient p-6 rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300 animate-fade-up`}
              >
                <div className="flex items-center gap-3 mb-3 flex-wrap">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                    <Briefcase className="w-3 h-3" />
                    {exp.title}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-foreground mb-2">
                  {exp.company}
                </h3>

                <div className={`flex flex-wrap gap-4 text-sm text-muted-foreground mb-4 ${
                  index % 2 === 0 ? "md:justify-end" : ""
                }`}>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {exp.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {exp.location}
                  </span>
                </div>

                <ul className={`space-y-2 text-muted-foreground text-sm ${
                  index % 2 === 0 ? "md:text-right" : ""
                }`}>
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-primary mt-1.5 flex-shrink-0">•</span>
                      <span className="text-left">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
