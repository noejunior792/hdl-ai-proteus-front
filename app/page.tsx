'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Cpu, Zap, Code2, Globe, Sparkles, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { ThemeToggle } from '@/components/theme-toggle';
import ResistorAnimation from '@/components/ui/resistor-animation';
import { PageLayout, PageContent } from '@/components/ui/page-layout';

const featureVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.5,
    },
  }),
};

const heroVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number]
    }
  }
};

export default function Home() {
  return (
    <PageLayout>
      {/* Background Elements */}
      <div className="absolute inset-0 circuit-bg opacity-50" />
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <ResistorAnimation />

      <PageContent>
        {/* Navigation */}
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="border-b border-border/50 backdrop-blur-md bg-background/80 sticky top-0 z-50"
        >
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <motion.div
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.5 }}
                className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors"
              >
                <Cpu className="w-6 h-6 text-primary" />
              </motion.div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent-teal bg-clip-text text-transparent">
                HDL AI Proteus
              </span>
            </Link>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Link href="/generate">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-primary/30 transition-all duration-300">
                  Get Started
                  <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </motion.nav>

        {/* Hero Section */}
        <section className="container mx-auto px-4 py-24 text-center flex-1 flex items-center justify-center">
          <motion.div
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            className="max-w-5xl mx-auto space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Badge className="bg-primary-soft text-primary border-primary/20 px-6 py-2 text-sm font-medium shadow-lg">
                <Sparkles className="w-4 h-4 mr-2" />
                AI-Powered HDL Generation
              </Badge>
            </motion.div>

            <motion.h1
              className="text-5xl md:text-7xl font-bold leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Generate HDL for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-accent-teal to-accent-purple animate-gradient glow-text">
                Proteus
              </span>
              <br />
              with AI Magic
            </motion.h1>

            <motion.p
              className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              Transform natural language descriptions into production-ready VHDL or Verilog code.
              Complete with testbenches and ready for simulation in Proteus Design Suite.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link href="/generate">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 group">
                  <Zap className="mr-2 w-5 h-5 group-hover:animate-bounce" />
                  Start Generating
                  <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Powerful Features for HDL Development
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to accelerate your digital design workflow
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: <Code2 className="w-8 h-8" />,
                title: "AI Code Generation",
                description: "Convert natural language to VHDL or Verilog with advanced AI models"
              },
              {
                icon: <Cpu className="w-8 h-8" />,
                title: "Proteus Integration",
                description: "Generate code optimized for Proteus Design Suite simulation"
              },
              {
                icon: <Globe className="w-8 h-8" />,
                title: "Testbench Creation",
                description: "Automatically generate comprehensive testbenches for validation"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                custom={index}
                variants={featureVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <Card className="h-full bg-background/50 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
                  <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                      <div className="p-3 rounded-full bg-primary/10 text-primary">
                        {feature.icon}
                      </div>
                    </div>
                    <CardTitle className="mb-2">{feature.title}</CardTitle>
                    <CardDescription className="text-sm">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>
      </PageContent>
    </PageLayout>
  );
}
