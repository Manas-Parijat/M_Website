import { motion } from "motion/react";
import { 
  Cloud, 
  ShieldCheck, 
  Code2, 
  Database, 
  Network, 
  Smartphone,
  ArrowUpRight
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and migration services tailored for your business needs.",
    icon: Cloud,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    title: "Cybersecurity",
    description: "Advanced threat protection and security audits to keep your data safe and compliant.",
    icon: ShieldCheck,
    color: "text-red-500",
    bg: "bg-red-500/10",
  },
  {
    title: "Software Development",
    description: "Custom software and application development using the latest tech stacks.",
    icon: Code2,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  {
    title: "Data Analytics",
    description: "Transform your raw data into actionable insights with our BI solutions.",
    icon: Database,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
  {
    title: "IT Consulting",
    description: "Strategic technology planning to align your IT infrastructure with business goals.",
    icon: Network,
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  {
    title: "Mobile Apps",
    description: "High-performance mobile applications for iOS and Android platforms.",
    icon: Smartphone,
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Comprehensive IT Solutions for Modern Enterprises</h3>
          <p className="text-muted-foreground text-lg">
            We offer a wide range of services designed to help your business thrive in the digital age. 
            Our team of experts is dedicated to delivering excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="group hover:shadow-xl transition-all duration-300 border-border/50 bg-background h-full">
                <CardHeader>
                  <div className={`${service.bg} w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <service.icon className={`w-6 h-6 ${service.color}`} />
                  </div>
                  <CardTitle className="text-2xl flex items-center justify-between">
                    {service.title}
                    <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed pt-2">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Industry-leading standards
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      24/7 Monitoring & Support
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
