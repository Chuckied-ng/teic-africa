import React from "react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

interface HeroSectionProps {
  title?: string;
  description?: string;
  primaryCTA?: string;
  secondaryCTA?: string;
  backgroundImage?: string;
}

const HeroSection = ({
  title = "Unlocking Africa's Untapped Energy Potential",
  description = "TEIC is the leading pan-African coalition transforming the continent's energy future through infrastructure-led development. We bridge vision and execution, closing urgent infrastructure gaps while mobilizing financing and elevating African capacity.",
  primaryCTA = "Explore Interactive Map",
  secondaryCTA = "See Live Projects",
  backgroundImage = "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1200&q=80",
}: HeroSectionProps) => {
  // Animation variants for staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const floatingCardVariants = {
    hidden: { y: 20, opacity: 0, scale: 0.9 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        delay: 0.4,
      },
    },
  };

  return (
    <section className="relative min-h-[700px] w-full overflow-hidden bg-white">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-bg via-purple-50 to-blue-50" />

      {/* Animated background elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-primary-grad-start/20 to-primary-grad-end/20 rounded-full blur-3xl animate-drift" />
      <div
        className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-br from-blue-1/20 to-accent-purple/20 rounded-full blur-3xl animate-drift"
        style={{ animationDelay: "2s" }}
      />

      {/* Content container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <motion.div
            className="space-y-8"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-text-strong leading-tight"
              variants={itemVariants}
            >
              {title}
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-text-muted leading-relaxed max-w-xl"
              variants={itemVariants}
            >
              {description}
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              variants={itemVariants}
            >
              <Button variant="gradient" size="lg" className="group">
                {primaryCTA}
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button variant="secondary" size="lg">
                {secondaryCTA}
              </Button>
            </motion.div>
          </motion.div>

          {/* Right side - Abstract artwork with floating cards */}
          <motion.div
            className="relative flex items-center justify-center"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {/* Main circular gradient */}
            <motion.div
              className="w-80 h-80 lg:w-96 lg:h-96 bg-gradient-to-br from-primary-grad-start via-blue-1 to-primary-grad-end rounded-full relative animate-drift"
              variants={itemVariants}
            >
              {/* Inner gradient circle */}
              <div className="absolute inset-8 bg-gradient-to-br from-accent-purple/30 to-blue-2/30 rounded-full backdrop-blur-sm" />
            </motion.div>

            {/* Floating glass cards */}
            <motion.div
              className="absolute top-8 -left-8 glass-card p-4 rounded-2xl animate-float"
              variants={floatingCardVariants}
              style={{ animationDelay: "0s" }}
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-grad-start to-primary-grad-end rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-text-strong">
                    Infrastructure Score
                  </div>
                  <div className="text-2xl font-bold text-primary-grad-start">
                    85%
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute bottom-8 -right-8 glass-card p-4 rounded-2xl animate-float"
              variants={floatingCardVariants}
              style={{ animationDelay: "1s" }}
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-1 to-blue-2 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-text-strong">
                    Transparency
                  </div>
                  <div className="text-2xl font-bold text-blue-1">92%</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute top-1/2 -right-16 glass-card p-3 rounded-xl animate-float"
              variants={floatingCardVariants}
              style={{ animationDelay: "2s" }}
            >
              <div className="text-xs font-medium text-text-muted mb-1">
                Active Projects
              </div>
              <div className="text-lg font-bold text-text-strong">1,247</div>
            </motion.div>

            {/* New orange card - 23 Countries */}
            <motion.div
              className="absolute bottom-1/4 -left-12 glass-card p-4 rounded-2xl animate-float"
              variants={floatingCardVariants}
              style={{ animationDelay: "3s" }}
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-text-strong">
                    Countries
                  </div>
                  <div className="text-2xl font-bold text-orange-500">23</div>
                </div>
              </div>
            </motion.div>

            {/* New yellow card - 1 Dashboard (smaller) */}
            <motion.div
              className="absolute top-1/4 -right-4 glass-card p-3 rounded-xl animate-float"
              variants={floatingCardVariants}
              style={{ animationDelay: "4s" }}
            >
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
                <div>
                  <div className="text-xs font-medium text-text-muted">
                    Dashboard
                  </div>
                  <div className="text-lg font-bold text-yellow-600">1</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
