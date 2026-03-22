import { motion } from "motion/react";
import { Mail } from "lucide-react";

export function ContactLine() {
  return (
    <section id="contact" className="max-w-3xl mx-auto px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <p className="text-2xl md:text-3xl font-serif leading-relaxed mb-12 text-foreground/90">
          If this makes sense to you,<br />
          we should talk.
        </p>

        <a
          href="mailto:gyujin@example.com"
          className="inline-flex items-center gap-3 px-8 py-4 border border-border rounded-lg hover:border-purple-500/50 hover:shadow-lg transition-all duration-300 group"
        >
          <Mail className="w-5 h-5 text-muted-foreground group-hover:text-purple-500 transition-colors duration-300" />
          <span className="text-lg">Email</span>
        </a>

        <p className="mt-16 text-sm text-muted-foreground">
          © 2026 Gyu Jin Kang
        </p>
      </motion.div>
    </section>
  );
}
