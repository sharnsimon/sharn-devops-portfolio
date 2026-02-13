// src/components/Projects.tsx
import {
  FolderGit2,
  Layers,
  Cloud,
  ShieldCheck,
  Network,
  ArrowRight,
} from "lucide-react";

type Project = {
  title: string;
  techStack: string[];
  highlights: string[];
  impact?: string;
  icon: React.ComponentType<{ className?: string }>;
};

const projects: Project[] = [
  {
    title: "Enterprise SSR/CSR Deployment Automation Platform",
    techStack: [
      "AWS (CloudFront, ECS, ECR, S3, Route53, WAF)",
      "Jenkins",
      "Docker",
      "Node.js",
    ],
    highlights: [
      "Architected and implemented a fully automated CI/CD deployment pipeline for SSR and CSR applications across Dev, UAT (India), and Production (India) environments",
      "Designed end-to-end Jenkins pipelines provisioning ECR repositories, ECS services, CloudFront distributions, and S3 static hosting",
      "Automated CloudFront distribution creation using AWS SDK v3 with dynamic Function associations",
      "Engineered intelligent CloudFront Function scaling logic to overcome AWS 100-distribution association limits by auto-cloning functions (csr-ssr-redirection, -1, -2, etc.)",
      "Implemented custom cache policy auto-scaling system for CloudFront when distribution attachment limits were reached",
      "Integrated WAF and security headers for production-grade protection",
      "Reduced manual deployment effort by 80% and eliminated environment drift across regions",
    ],
    impact: "Reduced manual deployment effort by 80%",
    icon: Cloud,
  },
  {
    title: "CloudFront Policy & Function Auto-Scaling Engine",
    techStack: ["AWS SDK v3", "Node.js", "CloudFront"],
    highlights: [
      "Developed a dynamic automation engine to manage AWS CloudFront limits at scale",
      "Built logic to detect policy/function usage thresholds",
      "Auto-created versioned policies and functions when AWS attachment limits were reached",
      "Ensured zero deployment failures due to CloudFront quota limits",
      "Standardized use of AWS managed caching policy (CachingOptimized) for default behaviors",
      "Enabled seamless horizontal scaling of enterprise storefront infrastructure",
      "This solution directly improved infrastructure scalability and prevented production outages",
    ],
    impact: "Prevented quota-limit deployment failures",
    icon: Layers,
  },
  {
    title: "Microservice Extraction & Email Marketing Platform (Zenmail)",
    techStack: ["Node.js", "Express.js", "PostgreSQL", "Docker", "AWS (ECS)"],
    highlights: [
      "Led the architectural transition of an email marketing module from a monolithic e-commerce system into a standalone scalable microservice",
      "Extracted and refactored third-party integrations into modular services",
      "Built customizable bulk email system with subject configuration and delivery tracking",
      "Implemented JWT authentication, validation, and secure APIs",
      "Containerized service and deployed using ECS",
      "Reduced dependency overhead and improved system maintainability",
    ],
    impact: "Improved maintainability via microservices",
    icon: FolderGit2,
  },
  {
    title: "Enterprise Network Architecture & VPC Peering Implementation",
    techStack: ["AWS VPC", "EC2", "Load Balancer"],
    highlights: [
      "Custom VPC creation with public/private subnets",
      "Internet Gateway & Route Table configuration",
      "VPC Peering between isolated environments",
      "Load Balancer origin integration (storefront.in.getzenbasket.in)",
      "Security group and NACL hardening",
    ],
    impact: "Hardened security + isolated environments",
    icon: Network,
  },
];

const Projects = () => {
  return (
    <section id="projects" className="relative">
      <div className="section-container">
        <div className="text-center mb-16">
          <p className="text-primary font-mono text-sm mb-4 animate-fade-up">
            // Things I’ve Built
          </p>
          <h2 className="text-4xl md:text-5xl font-bold animate-fade-up animation-delay-100">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, idx) => {
            const Icon = p.icon;
            return (
              <article
                key={p.title}
                className="card-gradient p-6 rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        {p.title}
                      </h3>
                      {p.impact && (
                        <p className="text-sm text-muted-foreground mt-1">
                          <span className="inline-flex items-center gap-2">
                            <ArrowRight className="w-4 h-4 text-primary" />
                            {p.impact}
                          </span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Small security badge for security-heavy projects */}
                  {p.techStack.some((t) => t.includes("WAF")) && (
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Security
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {p.techStack.map((t) => (
                    <span
                      key={`${p.title}-${t}`}
                      className="px-3 py-1 rounded-full bg-secondary/40 text-muted-foreground text-xs border border-border/50"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <ul className="space-y-2 text-muted-foreground text-sm">
                  {p.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-primary mt-1.5 flex-shrink-0">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* <div className="mt-10 text-center text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <Layers className="w-4 h-4 text-primary" />
            Want these with GitHub/demo links and screenshots? Add URL fields and I’ll wire it in.
          </span>
        </div> */}
      </div>
    </section>
  );
};

export default Projects;