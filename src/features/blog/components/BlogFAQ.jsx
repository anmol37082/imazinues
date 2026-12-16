"use client";

import { useState } from "react";
import styles from "./BlogFAQ.module.css";

const defaultFaqs = [
  {
    question: "Do your blogs include practical marketing tips?",
    answer:
      "Yes. Every article includes actionable tips, best practices, and real-world strategies that readers can apply to their businesses.",
  },
  {
    question: "Who writes the blogs at Imazine Us?",
    answer:
      "Our blogs are created by experienced digital marketers, SEO specialists, content strategists, designers, and industry professionals.",
  },
  {
    question: "Do you cover the latest digital marketing trends?",
    answer:
      "Yes. We regularly publish blogs covering the latest Google updates, AI tools, social media trends, SEO techniques, and marketing innovations.",
  },
  {
    question: "Are your blogs suitable for beginners?",
    answer:
      "Absolutely. Our blogs are written for beginners, business owners, entrepreneurs, students, and marketing professionals looking to improve their digital knowledge.",
  },
  {
    question: "What kind of blogs does Imazine Us publish?",
    answer:
      "We publish informative blogs on digital marketing, SEO, website development, branding, social media marketing, graphic design, content marketing, AI tools, business growth strategies, and the latest industry trends.",
  },
];

export default function BlogFAQ({
  faqs = defaultFaqs,
  title = "Frequently asked questions",
  subtitle = "Quick answers to common questions about this topic.",
  badge = "FAQs",
  showBadge = true,
  firstOpen = true,
}) {
  const [openIndex, setOpenIndex] = useState(firstOpen ? 0 : -1);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className={styles.faq}>
      <div className={styles.container}>
        <div className={styles.heading}>
          {showBadge && <span className={styles.badge}>{badge}</span>}
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>

        <div className={styles.list}>
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            const answerId = `blog-faq-answer-${index}`;

            return (
              <div
                key={item.question || index}
                className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}
              >
                <button
                  className={styles.question}
                  onClick={() => toggle(index)}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                >
                  <span className={styles.number}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.itemContent}>{item.question}</span>
                  <span className={styles.icon} aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                <div
                  id={answerId}
                  className={`${styles.answer} ${isOpen ? styles.answerOpen : ""}`}
                  aria-hidden={!isOpen}
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
