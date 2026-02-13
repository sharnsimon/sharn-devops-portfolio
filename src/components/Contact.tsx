import { Button } from "@/components/ui/button";
import { Mail, Phone, Linkedin, MapPin, Send } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="relative">
      <div className="section-container">
        <div className="text-center mb-16">
          <p className="text-primary font-mono text-sm mb-4 animate-fade-up">
            // Let's Connect
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-up animation-delay-100">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto animate-fade-up animation-delay-200">
            Open to full-time or graduate-level opportunities in Cloud, DevOps or DevSecOps.
            Available for both remote and onsite positions.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="card-gradient p-8 md:p-12 rounded-3xl border border-border/50 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />

            <div className="relative z-10 grid md:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  Contact Information
                </h3>

                <a
                  href="mailto:sharnjackson2002@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border/50 hover:border-primary/50 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="text-foreground font-medium">sharnjackson2002@gmail.com</p>
                  </div>
                </a>

                <a
                  href="tel:+447765508566"
                  className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border/50 hover:border-primary/50 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="text-foreground font-medium">+44 7765 508566</p>
                  </div>
                </a>

                <a
                  href="https://linkedin.com/in/sharn-simon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border/50 hover:border-primary/50 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Linkedin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">LinkedIn</p>
                    <p className="text-foreground font-medium">linkedin.com/in/sharn-simon</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border/50">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="text-foreground font-medium">Leicester, UK</p>
                  </div>
                </div>
              </div>

              {/* CTA Section */}
              <div className="flex flex-col justify-center items-center text-center md:items-start md:text-left">
                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 animate-pulse-glow">
                  <Send className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Ready to collaborate?
                </h3>
                <p className="text-muted-foreground mb-6">
                  I'm currently seeking opportunities to join a dynamic team where I can contribute 
                  my skills in DevOps, cloud infrastructure, and security.
                </p>
                <div className="space-y-3 w-full md:w-auto">
                  <Button variant="hero" size="lg" className="w-full md:w-auto" asChild>
                    <a href="mailto:sharnjackson2002@gmail.com">
                      <Mail className="w-5 h-5" />
                      Send Email
                    </a>
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    Full-time work rights in the UK • DBS Cleared • BPSS Eligible
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
