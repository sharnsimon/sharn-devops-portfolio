const skillCategories = [
  {
    category: "Programming",
    skills: ["JavaScript", "Python", "C++"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "MySQL", "AWS RDS", "S3", "DynamoDB"],
    color: "from-green-500 to-emerald-500",
  },
  {
    category: "Cloud (AWS)",
    skills: ["EC2", "Lambda", "API Gateway", "VPC", "CloudFront", "Route 53", "ACM", "SES", "SNS", "Secrets Manager"],
    color: "from-orange-500 to-yellow-500",
  },
  {
    category: "Infrastructure as Code",
    skills: ["CloudFormation", "Pulumi", "Terraform"],
    color: "from-purple-500 to-pink-500",
  },
  {
    category: "Container Orchestration",
    skills: ["Docker", "ECR", "ECS", "Kubernetes"],
    color: "from-cyan-500 to-blue-500",
  },
  {
    category: "Security",
    skills: ["IAM", "AWS WAF", "SonarQube", "OAuth", "Firewalls"],
    color: "from-red-500 to-orange-500",
  },
  {
    category: "Monitoring",
    skills: ["Grafana", "Prometheus", "OpenSearch", "CloudWatch"],
    color: "from-teal-500 to-green-500",
  },
  {
    category: "CI/CD",
    skills: ["Jenkins", "GitHub Actions", "GitLab CI/CD"],
    color: "from-indigo-500 to-purple-500",
  },
  {
    category: "Source Control",
    skills: ["Git", "GitHub", "Bitbucket"],
    color: "from-gray-500 to-slate-500",
  },
];

const Skills = () => {
  return (
    <section id="skills" className="relative">
      <div className="section-container">
        <div className="text-center mb-16">
          <p className="text-primary font-mono text-sm mb-4 animate-fade-up">
            // Technical Expertise
          </p>
          <h2 className="text-4xl md:text-5xl font-bold animate-fade-up animation-delay-100">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={category.category}
              className="card-gradient p-6 rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300 group animate-fade-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-2 h-8 rounded-full bg-gradient-to-b ${category.color}`} />
                <h3 className="font-semibold text-foreground">{category.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
