"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Image, 
  Video, 
  Shield, 
  Scan, 
  FileSearch, 
  BarChart3,
  Newspaper,
  Users,
  Scale,
  GraduationCap,
  FlaskConical,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import Button from '@/components/ui/Button';
import GlassCard from '@/components/ui/GlassCard';

const steps = [
  {
    icon: <FileSearch className="w-8 h-8" />,
    title: "Upload Media",
    description: "Drag and drop or select your image or video file for analysis"
  },
  {
    icon: <Scan className="w-8 h-8" />,
    title: "Forensic Analysis",
    description: "Our AI performs multi-layer forensic examination of the media"
  },
  {
    icon: <BarChart3 className="w-8 h-8" />,
    title: "Detailed Report",
    description: "Receive probability scores and explanations for detected artifacts"
  }
];

const useCases = [
  {
    icon: <Newspaper className="w-6 h-6" />,
    title: "Journalism Verification",
    description: "Verify authenticity of images and videos before publication"
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Social Media Moderation",
    description: "Detect manipulated content to maintain platform integrity"
  },
  {
    icon: <Scale className="w-6 h-6" />,
    title: "Legal Forensics",
    description: "Support legal proceedings with forensic media analysis"
  },
  {
    icon: <GraduationCap className="w-6 h-6" />,
    title: "Academic Integrity",
    description: "Verify authenticity of submitted visual materials"
  },
  {
    icon: <FlaskConical className="w-6 h-6" />,
    title: "AI Safety Research",
    description: "Study and understand AI-generated media characteristics"
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Personal Protection",
    description: "Protect yourself from deepfake-based fraud and misinformation"
  }
];

export default function HeroSection() {
  return (
    <div className="relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 cyber-bg" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
              >
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm text-primary">Advanced Forensic AI</span>
              </motion.div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight">
                Detect{' '}
                <span className="text-gradient-primary">AI-Generated</span>
                <br />& Deepfake Media
              </h1>
              
              <p className="text-lg text-gray-400 mb-8 max-w-xl mx-auto lg:mx-0">
                Probabilistic forensic detection powered by multi-layer neural analysis. 
                Identify synthetic media artifacts, manipulation signatures, and authenticity indicators.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/analyze">
                  <Button variant="primary" size="lg">
                    <Image className="w-5 h-5" />
                    Analyze Image
                  </Button>
                </Link>
                <Link href="/video-analysis">
                  <Button variant="secondary" size="lg">
                    <Video className="w-5 h-5" />
                    Analyze Video
                  </Button>
                </Link>
              </div>

              <div className="mt-8 flex items-center gap-6 justify-center lg:justify-start text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-safe" />
                  No data stored
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  Real-time analysis
                </div>
              </div>
            </motion.div>

            {/* Right: Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative hidden lg:block"
            >
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                {/* Main analysis preview card */}
                <div className="absolute inset-4 glass-panel overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
                  
                  {/* Scan line animation */}
                  <motion.div
                    className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent"
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                  />
                  
                  {/* Fake analysis preview */}
                  <div className="relative p-6 h-full flex flex-col justify-center">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-400">Texture Analysis</span>
                        <span className="text-primary font-medium">87%</span>
                      </div>
                      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-primary to-secondary"
                          initial={{ width: 0 }}
                          animate={{ width: '87%' }}
                          transition={{ duration: 1.5, delay: 0.5 }}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between mt-4">
                        <span className="text-sm text-gray-400">Frequency Artifacts</span>
                        <span className="text-danger font-medium">92%</span>
                      </div>
                      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-danger"
                          initial={{ width: 0 }}
                          animate={{ width: '92%' }}
                          transition={{ duration: 1.5, delay: 0.7 }}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between mt-4">
                        <span className="text-sm text-gray-400">Semantic Coherence</span>
                        <span className="text-safe font-medium">45%</span>
                      </div>
                      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-safe"
                          initial={{ width: 0 }}
                          animate={{ width: '45%' }}
                          transition={{ duration: 1.5, delay: 0.9 }}
                        />
                      </div>
                    </div>
                    
                    <div className="mt-8 p-4 rounded-lg bg-danger/10 border border-danger/20">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-danger/20 flex items-center justify-center">
                          <span className="text-danger font-bold text-lg">78%</span>
                        </div>
                        <div>
                          <p className="text-white font-medium">AI-Generated Probability</p>
                          <p className="text-danger text-sm">High likelihood of synthetic origin</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating elements */}
                <motion.div
                  className="absolute -top-4 -right-4 p-4 glass-panel"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Shield className="w-8 h-8 text-primary" />
                </motion.div>
                
                <motion.div
                  className="absolute -bottom-4 -left-4 p-4 glass-panel"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                >
                  <Scan className="w-8 h-8 text-secondary" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
              How It <span className="text-gradient-primary">Works</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Our forensic analysis engine uses multiple detection layers to identify synthetic media
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <GlassCard hover className="text-center h-full">
                  <div className="flex items-center justify-center mb-4">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                        {step.icon}
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                        {index + 1}
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-gray-400">{step.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="relative py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
              Use <span className="text-gradient-primary">Cases</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Trusted by professionals across industries for media authenticity verification
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {useCases.map((useCase, index) => (
              <motion.div
                key={useCase.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard hover className="h-full group">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      {useCase.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-primary transition-colors">
                        {useCase.title}
                      </h3>
                      <p className="text-gray-400 text-sm">{useCase.description}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-panel p-12 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
                Ready to <span className="text-gradient-primary">Verify</span> Your Media?
              </h2>
              <p className="text-gray-400 mb-8 max-w-xl mx-auto">
                Start analyzing images and videos for AI-generated content and deepfake manipulation today.
              </p>
              <Link href="/analyze">
                <Button variant="primary" size="lg">
                  Start Free Analysis
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
