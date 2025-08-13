'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const privacyFeatures = [
  {
    title: "Your Device, Your Data",
    description: "All journal entries are stored locally on your device. We never have access to your personal thoughts.",
    icon: "💾"
  },
  {
    title: "No Cloud Sync",
    description: "By design, there's no cloud backup. Your private thoughts stay private, always.",
    icon: "☁️"
  },
  {
    title: "Encrypted Storage",
    description: "Optional encryption for your journal entries using industry-standard AES-256 encryption.",
    icon: "🔐"
  }
];

const Privacy = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-4xl mx-auto text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          ref={ref}
        >
          <h2 className="text-4xl font-bold mb-4">Privacy First, Always</h2>
          <p className="text-xl text-gray-300">
            In a world of constant surveillance, Blank is your digital sanctuary
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {privacyFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              className={`bg-gray-800 p-6 rounded-xl border border-gray-700 ${feature.title === "Encrypted Storage" ? "md:col-span-2 md:justify-self-center md:max-w-xl" : ""
                }`}
              variants={itemVariants}
              whileHover={{
                scale: 1.02,
                borderColor: "rgb(99 102 241)",
                transition: { duration: 0.2 }
              }}
            >
              <div className="flex items-start space-x-4">
                <motion.div
                  className="text-3xl"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  {feature.icon}
                </motion.div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="bg-gradient-to-r from-indigo-900 to-purple-900 rounded-2xl p-8 max-w-3xl mx-auto"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="text-center">
            <motion.h3
              className="text-2xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Why Local Storage Matters
            </motion.h3>
            <motion.p
              className="text-gray-200 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              Your journal is deeply personal. It contains your fears, dreams, and innermost thoughts.
              We believe this data should never leave your device.
            </motion.p>
            <motion.div
              className="grid md:grid-cols-3 gap-4 text-sm"
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              <motion.div
                className="bg-white/10 backdrop-blur p-3 rounded-lg"
                variants={cardVariants}
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "rgba(255, 255, 255, 0.15)"
                }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <p className="font-semibold">No Data Breaches</p>
                <p className="text-gray-300 text-xs mt-1">Can't leak what we don't have</p>
              </motion.div>
              <motion.div
                className="bg-white/10 backdrop-blur p-3 rounded-lg"
                variants={cardVariants}
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "rgba(255, 255, 255, 0.15)"
                }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <p className="font-semibold">No Selling Data</p>
                <p className="text-gray-300 text-xs mt-1">Your thoughts aren't for sale</p>
              </motion.div>
              <motion.div
                className="bg-white/10 backdrop-blur p-3 rounded-lg"
                variants={cardVariants}
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "rgba(255, 255, 255, 0.15)"
                }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <p className="font-semibold">True Ownership</p>
                <p className="text-gray-300 text-xs mt-1">Export or delete anytime</p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Privacy;