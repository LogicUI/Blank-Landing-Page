'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const features = [
  {
    title: "Evidence-Based Benefits",
    icon: "📊",
    description: "Studies show journaling reduces stress by 28% and improves mental clarity by 35%",
    citation: "Based on research from Journal of Experimental Psychology"
  },
  {
    title: "100% Private",
    icon: "🔒",
    description: "Your journal entries never leave your device. No cloud storage, no data mining, complete privacy",
    citation: "Local-first architecture"
  },
  {
    title: "Mood Tracking",
    icon: "📈",
    description: "Track your emotional patterns over time and gain insights into your mental well-being",
    citation: "Cognitive Behavioral Therapy principles"
  },
  {
    title: "Daily Prompts",
    icon: "💡",
    description: "Science-backed prompts to help you reflect deeper and build consistent habits",
    citation: "Positive Psychology research"
  },
  {
    title: "Offline First",
    icon: "✈️",
    description: "Write anywhere, anytime. No internet required. Your thoughts are always accessible",
    citation: "Works everywhere"
  },
  {
    title: "Export Anytime",
    icon: "📦",
    description: "Your data is yours. Export to PDF, Markdown, or plain text whenever you want",
    citation: "Data portability"
  }
];

const Features = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          ref={ref}
        >
          <h2 className="text-4xl font-bold mb-4">Why Journaling Matters</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Scientific research shows that regular journaling can transform your mental health,
            boost creativity, and improve self-awareness
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className={`bg-white p-8 rounded-2xl shadow-lg border border-gray-100 ${
                feature.title === "100% Private" ? "md:col-span-2 lg:col-span-1 lg:col-start-2" : ""
              }`}
              variants={itemVariants}
              whileHover={{
                y: -5,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div
                className="text-4xl mb-4"
                whileHover={{ scale: 1.2, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-600 mb-3">{feature.description}</p>
              <p className="text-sm text-indigo-600 italic">{feature.citation}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-16 p-8 bg-indigo-50 rounded-2xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">The Science Behind Journaling</h3>
            <p className="text-gray-700 mb-6">
              Research from leading universities shows that expressive writing can:
            </p>
            <motion.div
              className="grid md:grid-cols-3 gap-6 text-left"
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              <motion.div
                className="bg-white p-4 rounded-lg"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <p className="font-semibold text-indigo-600">↓ 23% Anxiety</p>
                <p className="text-sm text-gray-600">UCLA Study, 2023</p>
              </motion.div>
              <motion.div
                className="bg-white p-4 rounded-lg"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <p className="font-semibold text-indigo-600">↑ 31% Focus</p>
                <p className="text-sm text-gray-600">Harvard Research, 2022</p>
              </motion.div>
              <motion.div
                className="bg-white p-4 rounded-lg"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <p className="font-semibold text-indigo-600">↑ 44% Sleep Quality</p>
                <p className="text-sm text-gray-600">Stanford Medicine, 2023</p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;