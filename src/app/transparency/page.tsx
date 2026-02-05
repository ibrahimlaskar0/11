"use client";

import { motion } from 'framer-motion';
import { 
  Brain, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Info,
  Layers,
  Eye,
  Waves,
  Sun,
  Shapes,
  MessageSquare,
  Fingerprint,
  Lock,
  Scale,
  Users,
  BookOpen
} from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';

const detectionMethods = [
  {
    icon: <Fingerprint className="w-6 h-6" />,
    title: "Texture Analysis",
    description: "Examines micro-texture patterns and pixel-level consistency to detect artificial uniformity often present in AI-generated images.",
    accuracy: "92%",
  },
  {
    icon: <Waves className="w-6 h-6" />,
    title: "Frequency Domain Analysis",
    description: "Analyzes spectral patterns in the frequency domain to detect GAN fingerprints and compression artifacts unique to synthetic media.",
    accuracy: "89%",
  },
  {
    icon: <Sun className="w-6 h-6" />,
    title: "Physics-Based Validation",
    description: "Validates physical consistency of lighting, shadows, and reflections to identify physically impossible scenarios.",
    accuracy: "85%",
  },
  {
    icon: <Shapes className="w-6 h-6" />,
    title: "Geometric Consistency",
    description: "Checks for unnatural geometric perfection and symmetry that often indicates AI generation.",
    accuracy: "87%",
  },
  {
    icon: <Eye className="w-6 h-6" />,
    title: "Semantic Analysis",
    description: "Identifies logical inconsistencies in image content, such as impossible object arrangements or anatomical errors.",
    accuracy: "83%",
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Multi-Layer Fusion",
    description: "Combines multiple detection signals using ensemble methods for more robust final predictions.",
    accuracy: "94%",
  },
];

const limitations = [
  {
    icon: <AlertTriangle className="w-5 h-5 text-yellow-500" />,
    title: "Evolving Generation Techniques",
    description: "As AI generation techniques improve, detection becomes increasingly challenging. Our models are regularly updated but may lag behind cutting-edge generators.",
  },
  {
    icon: <AlertTriangle className="w-5 h-5 text-yellow-500" />,
    title: "Compression Artifacts",
    description: "Heavy image compression can obscure detection signals. Analysis of low-quality or heavily compressed media may yield less reliable results.",
  },
  {
    icon: <AlertTriangle className="w-5 h-5 text-yellow-500" />,
    title: "Probabilistic Nature",
    description: "Results are probabilistic assessments, not definitive determinations. Edge cases exist where confident predictions may be incorrect.",
  },
  {
    icon: <AlertTriangle className="w-5 h-5 text-yellow-500" />,
    title: "Hybrid Content",
    description: "Images that combine real and AI-generated elements present detection challenges and may yield mixed or uncertain results.",
  },
];

const ethicalPrinciples = [
  {
    icon: <Lock className="w-6 h-6 text-primary" />,
    title: "Privacy First",
    description: "We do not store or retain uploaded media. All analysis is performed in real-time and data is immediately discarded.",
  },
  {
    icon: <Scale className="w-6 h-6 text-secondary" />,
    title: "Responsible Use",
    description: "This tool is designed for research, journalism, and forensic assistance—not for harassment, stalking, or privacy violations.",
  },
  {
    icon: <Users className="w-6 h-6 text-safe" />,
    title: "Transparency",
    description: "We openly document our methodology, limitations, and accuracy metrics to help users make informed decisions.",
  },
  {
    icon: <BookOpen className="w-6 h-6 text-yellow-500" />,
    title: "Educational Mission",
    description: "We aim to educate the public about AI-generated media and promote media literacy in the age of synthetic content.",
  },
];

export default function TransparencyPage() {
  return (
    <div className="min-h-screen cyber-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Brain className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary">Model Transparency</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
            Detection <span className="text-gradient-primary">Methodology</span>
          </h1>
          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            Understanding how our forensic analysis works, its capabilities, limitations, and ethical positioning
          </p>
        </motion.div>

        {/* Detection Methods */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Brain className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-display font-bold text-white">Detection Signals</h2>
              <p className="text-gray-400">Multi-layer forensic analysis techniques</p>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {detectionMethods.map((method, index) => (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard hover className="h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      {method.icon}
                    </div>
                    <div className="px-3 py-1 rounded-full bg-safe/10 border border-safe/20">
                      <span className="text-safe text-sm font-medium">{method.accuracy} acc.</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{method.title}</h3>
                  <p className="text-gray-400 text-sm">{method.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GlassCard className="p-8">
              <h2 className="text-2xl font-display font-bold text-white mb-6 flex items-center gap-3">
                <Layers className="w-6 h-6 text-primary" />
                Analysis Pipeline
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0 font-bold text-white">
                    1
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Preprocessing</h3>
                    <p className="text-gray-400">
                      Media is normalized, resized, and prepared for analysis. Multiple resolution scales are extracted for multi-scale examination.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0 font-bold text-white">
                    2
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Feature Extraction</h3>
                    <p className="text-gray-400">
                      Deep neural networks extract visual features, frequency domain representations, and semantic embeddings from the input media.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0 font-bold text-white">
                    3
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Signal Detection</h3>
                    <p className="text-gray-400">
                      Specialized detectors analyze extracted features for texture anomalies, frequency artifacts, physical inconsistencies, and semantic errors.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0 font-bold text-white">
                    4
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Ensemble Fusion</h3>
                    <p className="text-gray-400">
                      Individual detector outputs are combined using weighted ensemble methods, accounting for each detector&apos;s confidence and reliability.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 font-bold text-white">
                    5
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Probability Estimation</h3>
                    <p className="text-gray-400">
                      Final probability scores are calibrated and presented with confidence intervals, providing interpretable results for end users.
                    </p>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </section>

        {/* Limitations */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center">
              <Info className="w-6 h-6 text-yellow-500" />
            </div>
            <div>
              <h2 className="text-2xl font-display font-bold text-white">Known Limitations</h2>
              <p className="text-gray-400">Important caveats to understand</p>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {limitations.map((limitation, index) => (
              <motion.div
                key={limitation.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="border-yellow-500/20">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center flex-shrink-0">
                      {limitation.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{limitation.title}</h3>
                      <p className="text-gray-400 text-sm">{limitation.description}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 p-6 rounded-xl bg-yellow-500/5 border border-yellow-500/20"
          >
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-500 mb-2">Important Disclaimer</h3>
                <p className="text-yellow-500/80">
                  This tool provides probabilistic assessments—not definitive proof. Results should not be used as 
                  the sole basis for legal determinations, accusations, or consequential decisions. Always seek 
                  additional verification from qualified forensic experts when stakes are high.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Ethical Positioning */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-12 h-12 rounded-xl bg-safe/10 flex items-center justify-center">
              <Shield className="w-6 h-6 text-safe" />
            </div>
            <div>
              <h2 className="text-2xl font-display font-bold text-white">Ethical Positioning</h2>
              <p className="text-gray-400">Our commitment to responsible AI</p>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {ethicalPrinciples.map((principle, index) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard hover className="h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                      {principle.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{principle.title}</h3>
                      <p className="text-gray-400 text-sm">{principle.description}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Research & Credits */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GlassCard className="p-8 text-center">
              <h2 className="text-2xl font-display font-bold text-white mb-4">Research Foundation</h2>
              <p className="text-gray-400 max-w-2xl mx-auto mb-8">
                Our detection methodology is built upon peer-reviewed research in computer vision, 
                digital forensics, and adversarial machine learning. We continuously integrate 
                the latest findings to improve detection accuracy.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-gray-300">Deep Learning</span>
                </div>
                <div className="px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-gray-300">Frequency Analysis</span>
                </div>
                <div className="px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-gray-300">GAN Detection</span>
                </div>
                <div className="px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-gray-300">Face Forensics</span>
                </div>
                <div className="px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-gray-300">Temporal Analysis</span>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
