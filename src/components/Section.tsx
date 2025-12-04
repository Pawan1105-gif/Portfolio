import { motion } from "framer-motion";
import { PropsWithChildren } from "react";

type SectionProps = PropsWithChildren<{
  id: string;
  title: string;
  eyebrow?: string;
}>;

const Section = ({ id, title, eyebrow, children }: SectionProps) => {
  return (
    <section id={id} className="section">
      <motion.div
        className="section-inner"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <div className="section-header">
          {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
          <h2>{title}</h2>
        </div>
        {children}
      </motion.div>
    </section>
  );
};

export default Section;


