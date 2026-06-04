import { motion } from "framer-motion";
import { Shield, Rocket, TrendingUp, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const About = () => {
  return (
    <section id="about" className="py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          {/* Header Badge */}
          <div className="flex justify-center mb-6">
            <Badge className="bg-primary/10 text-primary border-primary/30 px-4 py-1.5 text-sm">
              <Rocket className="w-3.5 h-3.5 mr-1.5" />
              About Me
            </Badge>
          </div>

          {/* Main Heading */}
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold mb-6 text-center"
          >
            Hi, I'm{" "}
            <span className="text-gradient-purple">Sultan Mahmud</span>
          </motion.h2>

          {/* Summary */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-center text-muted-foreground mb-4 leading-relaxed"
          >
            A <span className="text-foreground font-medium">Backend Engineer</span> from Dhaka, Bangladesh, 
            specializing in <span className="text-foreground font-medium">distributed systems</span> and{" "}
            <span className="text-foreground font-medium">Kubernetes infrastructure</span>.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-base text-center text-muted-foreground mb-8 leading-relaxed"
          >
            Built production-grade systems with complete CI/CD pipelines, including an ML-enhanced 
            Kubernetes autoscaler (60% cost reduction) and high-performance microservices (sub-1ms latency). 
            Deep expertise in AWS, Python, Go, and infrastructure automation.
          </motion.p>

          {/* What I Built */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-card border-border glow-border rounded-lg p-6 mb-8"
          >
            <h3 className="font-semibold text-lg mb-4 text-center">
              Recent Work
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-sm">ElastiKube</p>
                  <p className="text-xs text-muted-foreground">
                    ML-enhanced K8s autoscaler with 60% cost reduction
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-sm">URL Shortener (Snipl)</p>
                  <p className="text-xs text-muted-foreground">
                    Polyglot stack: sub-1ms Go redirects + React 18 PWA on Cloudflare
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-accent-foreground shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-sm">Production Systems</p>
                  <p className="text-xs text-muted-foreground">
                    Full CI/CD pipelines with automated deployments, monitoring
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Rocket className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-sm">Infrastructure</p>
                  <p className="text-xs text-muted-foreground">
                    Multi-AZ AWS, 11+ EC2 instances, Pulumi/Ansible
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Current Status - Seeking Opportunities */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-8 text-center"
          >
            <p className="text-sm text-muted-foreground mb-3 font-medium">
              🎯 Actively Seeking Full-Time Opportunities
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <Badge className="bg-primary/10 text-primary border-primary/30">Backend Engineering</Badge>
              <Badge className="bg-secondary/10 text-secondary border-secondary/30">DevOps Engineering</Badge>
              <Badge className="bg-accent/10 text-accent-foreground border-accent/30">Distributed Systems</Badge>
              <Badge className="bg-destructive/10 text-destructive border-destructive/30">Remote Preferred</Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Open to remote and onsite roles | Available immediately
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;