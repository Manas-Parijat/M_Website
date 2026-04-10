import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Zap, Globe } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-pulse delay-700" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6">
            <Zap className="w-3 h-3" />
            Next-Gen IT Infrastructure
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6">
            Empowering Your <span className="text-primary">Digital Evolution</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
            We provide cutting-edge IT solutions, from cloud migration to cybersecurity, 
            helping businesses scale with confidence in an ever-changing digital landscape.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="rounded-full px-8 h-12 text-base group">
              Explore Our Services
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 h-12 text-base">
              Book a Consultation
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-8 border-t border-border pt-8">
            <div>
              <div className="text-2xl font-bold">500+</div>
              <div className="text-sm text-muted-foreground">Clients Worldwide</div>
            </div>
            <div>
              <div className="text-2xl font-bold">99.9%</div>
              <div className="text-sm text-muted-foreground">Uptime Guaranteed</div>
            </div>
            <div>
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-sm text-muted-foreground">Expert Support</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden border border-border shadow-2xl bg-card">
            <img
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000"
              alt="IT Infrastructure"
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            
            {/* Floating Cards */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 -left-6 bg-background p-4 rounded-xl border border-border shadow-lg flex items-center gap-3"
            >
              <div className="bg-green-500/10 p-2 rounded-lg">
                <Shield className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <div className="text-xs font-bold">Security Active</div>
                <div className="text-[10px] text-muted-foreground">Threats Blocked: 1.2k</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-10 -right-6 bg-background p-4 rounded-xl border border-border shadow-lg flex items-center gap-3"
            >
              <div className="bg-blue-500/10 p-2 rounded-lg">
                <Globe className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <div className="text-xs font-bold">Global Network</div>
                <div className="text-[10px] text-muted-foreground">12 Data Centers</div>
              </div>
            </motion.div>
          </div>
          
          {/* Decorative Rings */}
          <div className="absolute -top-10 -right-10 w-40 h-40 border-2 border-primary/20 rounded-full -z-10" />
          <div className="absolute -bottom-10 -left-10 w-60 h-60 border-2 border-primary/10 rounded-full -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
