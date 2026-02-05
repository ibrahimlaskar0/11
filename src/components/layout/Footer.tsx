"use client";

import Link from 'next/link';
import { Shield, Github, Mail, FileText, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background/80 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Shield className="w-8 h-8 text-primary" />
              <span className="font-display font-bold text-xl text-gradient-primary">
                DeepGuard AI
              </span>
            </Link>
            <p className="text-gray-400 text-sm max-w-md mb-4">
              Advanced forensic analysis platform for detecting AI-generated and deepfake media. 
              Leveraging multi-layer neural analysis for probabilistic authenticity assessment.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <Github className="w-5 h-5 text-gray-400 hover:text-white" />
              </a>
              <a
                href="mailto:contact@deepguard.ai"
                className="p-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <Mail className="w-5 h-5 text-gray-400 hover:text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Platform</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/analyze" className="text-gray-400 hover:text-primary text-sm transition-colors">
                  Image Analysis
                </Link>
              </li>
              <li>
                <Link href="/video-analysis" className="text-gray-400 hover:text-primary text-sm transition-colors">
                  Video Analysis
                </Link>
              </li>
              <li>
                <Link href="/transparency" className="text-gray-400 hover:text-primary text-sm transition-colors">
                  Methodology
                </Link>
              </li>
            </ul>
          </div>

          {/* Research */}
          <div>
            <h4 className="font-semibold text-white mb-4">Research</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors flex items-center gap-1">
                  Research Paper <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors flex items-center gap-1">
                  API Documentation <FileText className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors flex items-center gap-1">
                  GitHub Repository <Github className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2026 DeepGuard AI. For research and forensic assistance purposes only.
            </p>
            <div className="flex items-center gap-6">
              <Link href="#" className="text-gray-500 hover:text-gray-400 text-sm">
                Privacy Policy
              </Link>
              <Link href="#" className="text-gray-500 hover:text-gray-400 text-sm">
                Terms of Service
              </Link>
              <Link href="#" className="text-gray-500 hover:text-gray-400 text-sm">
                Contact
              </Link>
            </div>
          </div>
          
          {/* Disclaimer */}
          <div className="mt-6 p-4 rounded-lg bg-yellow-500/5 border border-yellow-500/20">
            <p className="text-yellow-500/80 text-xs text-center">
              ⚠️ Probabilistic Assessment — Not Definitive Proof. This tool provides forensic assistance 
              and should not be used as the sole basis for legal or definitive authenticity determinations.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
