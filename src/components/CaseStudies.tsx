import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "Global Cloud Migration",
    client: "FinTech Corp",
    description: "Successfully migrated 200+ servers to AWS with zero downtime.",
    tags: ["Cloud", "AWS", "Migration"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Cybersecurity Overhaul",
    client: "HealthSafe Inc",
    description: "Implemented zero-trust architecture for a major healthcare provider.",
    tags: ["Security", "Zero-Trust", "Compliance"],
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "AI-Driven Analytics",
    client: "RetailFlow",
    description: "Developed a custom BI tool that increased sales by 15% through predictive modeling.",
    tags: ["AI", "Data", "Retail"],
    image: "https://images.unsplash.com/photo-1518186239717-2e9b136758e5?auto=format&fit=crop&q=80&w=800",
  },
];

export function CaseStudies() {
  return (
    <section id="case-studies" className="py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Case Studies</h2>
            <h3 className="text-4xl md:text-5xl font-bold">Success Stories from Our Partners</h3>
          </div>
          <p className="text-muted-foreground max-w-sm">
            Real-world examples of how we've helped businesses overcome challenges and achieve their goals.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden border-border/50 group cursor-pointer">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
                      {project.client}
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex gap-2 mb-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-primary">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
