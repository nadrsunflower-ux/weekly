"use client";

import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="py-12 border-t border-border/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-xl font-bold text-primary mb-2">NEANDER LAB</p>
          <p className="text-sm text-muted-foreground">업무 현황 리포트</p>
        </motion.div>
      </div>
    </footer>
  );
}
