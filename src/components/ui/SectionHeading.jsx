import React from "react";
import { motion } from "framer-motion";
import "./SectionHeading.css";

const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
  description,
  centered = true,
  className = "",
}) => {
  const supportingText = description || subtitle;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`section-heading ${centered ? "text-center" : ""} ${className}`}
    >
      {eyebrow && <p className="section-heading-eyebrow">{eyebrow}</p>}
      <h2 className="section-heading-title">{title}</h2>
      {supportingText && <p className="section-heading-subtitle">{supportingText}</p>}
      <div className={`section-heading-line ${centered ? "centered" : ""}`} />
    </motion.div>
  );
};

export default SectionHeading;
