import { motion } from "motion/react";
import { CheckCircle2, Users, Award, Clock } from "lucide-react";

const stats = [
  { label: "Years of Experience", value: "15+", icon: Clock },
  { label: "Expert Engineers", value: "120+", icon: Users },
  { label: "Industry Awards", value: "25+", icon: Award },
];

export function About() {
  return (
    <section id="about" className="py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000"
                alt="Our Team"
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-primary p-8 rounded-2xl text-primary-foreground shadow-xl hidden md:block">
              <div className="text-4xl font-bold mb-1">98%</div>
              <div className="text-sm font-medium opacity-90">Client Satisfaction Rate</div>
            </div>
            {/* Decorative dots */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-[radial-gradient(#e5e7eb_2px,transparent_2px)] [background-size:16px_16px] -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Who We Are</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">Driving Innovation Through Technology</h3>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Founded in 2010, Nexus IT Solutions has been at the forefront of the technology revolution. 
              We don't just provide services; we build partnerships that drive business growth. 
              Our mission is to simplify complex technology for our clients.
            </p>

            <div className="space-y-4 mb-10">
              {[
                "Tailored solutions for every business size",
                "Dedicated team of certified professionals",
                "Commitment to security and data privacy",
                "Innovative approach to problem-solving"
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center p-4 rounded-xl bg-muted/50">
                  <stat.icon className="w-6 h-6 mx-auto mb-2 text-primary" />
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
