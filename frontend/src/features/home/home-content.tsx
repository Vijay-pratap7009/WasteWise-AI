"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  BarChart3,
  Camera,
  Globe,
  MapPin,
  Recycle,
  Shield,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

const features = [
  {
    icon: Camera,
    title: "Snap & Report",
    desc: "Upload waste photos with location data in seconds",
  },
  {
    icon: MapPin,
    title: "Live Tracking",
    desc: "Real-time map view of all waste reports in your area",
  },
  {
    icon: BarChart3,
    title: "AI Priority",
    desc: "Smart prioritization based on severity and impact",
  },
  {
    icon: Shield,
    title: "Role-Based Access",
    desc: "Citizens, NGOs, and municipalities each get tailored views",
  },
  {
    icon: Zap,
    title: "Instant Alerts",
    desc: "Get notified when waste in your area is reported or resolved",
  },
  {
    icon: Globe,
    title: "Open & Transparent",
    desc: "Full transparency on waste management progress",
  },
];

const stats = [
  { value: "10K+", label: "Reports Filed", icon: TrendingUp },
  { value: "500+", label: "Active Users", icon: Users },
  { value: "85%", label: "Resolution Rate", icon: Recycle },
  { value: "12", label: "Cities Covered", icon: Globe },
];

export function HomeContent() {
  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden">
        <div className="absolute top-20 -left-40 w-80 h-80 bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute top-40 -right-40 w-96 h-96 bg-accent/15 rounded-full blur-[120px]" />

        <div className="max-w-7xl mx-auto px-4 md:px-8 pt-20 pb-32 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm mb-8"
            >
              <Recycle className="w-4 h-4" />
              AI-Powered Waste Management
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
            >
              Smart Waste
              <span className="gradient-text"> Live Tracking</span>
              <br />& Priority System
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto"
            >
              Report waste instantly, track cleanup in real-time, and let AI
              prioritize the most critical areas. Making our cities cleaner,
              one report at a time.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/auth?mode=register">
                <Button size="lg" className="gap-2 text-base px-8">
                  Start Reporting <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 text-base px-8"
                >
                  View Dashboard
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="text-center"
              >
                <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                <div className="text-3xl md:text-4xl font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-400 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need to
              <span className="gradient-text"> Clean Your City</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              From reporting to resolution, our platform covers the entire
              waste management lifecycle.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <Card className="glass-card-hover h-full transition-all duration-300">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-slate-400 text-sm">{feature.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5" />
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Make a <span className="gradient-text">Difference</span>?
            </h2>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto">
              Join thousands of citizens who are actively making their cities
              cleaner and healthier.
            </p>
            <Link href="/auth?mode=register">
              <Button size="lg" className="gap-2 text-base px-8">
                Get Started Free <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Recycle className="w-5 h-5 text-primary" />
            <span className="font-semibold gradient-text">SmartWaste AI</span>
          </div>
          <p className="text-sm text-slate-500">
            (c) 2024 SmartWaste AI. Building cleaner cities with technology.
          </p>
        </div>
      </footer>
    </div>
  );
}
