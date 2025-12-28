import { motion } from 'framer-motion';
import { Terminal, Zap, Globe, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative pt-28 pb-6 px-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* Title + Badge inline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-4 mb-3"
        >
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight">
            <span className="text-gradient">SWEAT LODGE CARDS</span>
          </h1>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand/10 border border-brand/20">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse-slow" />
            <span className="font-mono text-xs text-brand">MCP</span>
          </div>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-heading text-lg text-text-secondary mb-3"
        >
          Lakota Sweat Lodge Cards Oracle System
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="font-body text-lg text-text-secondary max-w-2xl mx-auto mb-5"
        >
          Access all 50 sacred cards, perform readings, and explore the teachings of Chief Archie Fire Lame Deer through the Model Context Protocol. Experience both short and in-depth spiritual guidance.
        </motion.p>

        {/* Cards Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center mb-3"
        >
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand/10 border border-brand/30">
            <Sparkles className="w-3.5 h-3.5 text-brand" />
            <span className="font-mono text-xs text-brand">50 Cards • 4+ Spreads • Sacred Readings</span>
          </div>
        </motion.div>

        {/* Feature Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex flex-wrap items-center justify-center gap-2"
        >
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-secondary border border-border-subtle">
            <Terminal className="w-3.5 h-3.5 text-text-tertiary" />
            <span className="font-mono text-xs text-text-secondary">MCP Server</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-secondary border border-border-subtle">
            <Zap className="w-3.5 h-3.5 text-success" />
            <span className="font-mono text-xs text-text-secondary">AI-Ready</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-secondary border border-border-subtle">
            <Globe className="w-3.5 h-3.5 text-accent" />
            <span className="font-mono text-xs text-text-secondary">Open Source</span>
          </div>
          <a
            href="/api/"
            className="px-4 py-1.5 rounded-lg font-heading font-medium text-xs bg-bg-secondary hover:bg-bg-tertiary text-text-secondary border border-border-subtle transition-all duration-300"
          >
            API Docs
          </a>
        </motion.div>
      </div>
    </section>
  );
}
