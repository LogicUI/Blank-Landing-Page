'use client';

import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const linkVariants = {
    hover: { 
      scale: 1.05,
      color: "rgb(99 102 241)",
      transition: { type: "spring", stiffness: 400, damping: 17 }
    }
  };

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.h3 
              className="text-2xl font-bold gradient-text mb-2"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              Blank
            </motion.h3>
            <p className="text-gray-600">Your thoughts, your privacy, your journal.</p>
          </motion.div>
          
          <motion.div 
            className="flex justify-center space-x-8 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.a 
              href="#features" 
              className="text-gray-600 transition-colors"
              variants={linkVariants}
              whileHover="hover"
            >
              Features
            </motion.a>
            <motion.a 
              href="#signup" 
              className="text-gray-600 transition-colors"
              variants={linkVariants}
              whileHover="hover"
            >
              Early Access
            </motion.a>
            <motion.a 
              href="#privacy" 
              className="text-gray-600 transition-colors"
              variants={linkVariants}
              whileHover="hover"
            >
              Privacy
            </motion.a>
            <motion.a 
              href="mailto:contact@blank.app" 
              className="text-gray-600 transition-colors"
              variants={linkVariants}
              whileHover="hover"
            >
              Contact
            </motion.a>
          </motion.div>
          
          <motion.div 
            className="text-center text-gray-500 text-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <p>&copy; {currentYear} Blank. All rights reserved.</p>
            <motion.p 
              className="mt-2"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              Made with ❤️ for people who value privacy
            </motion.p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;