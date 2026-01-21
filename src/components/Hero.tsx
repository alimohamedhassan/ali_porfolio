import { motion } from "framer-motion";
import { Github, Mail, Sparkles, Code2, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

const FloatingShape = ({ className, delay = 0 }: { className: string; delay?: number }) => (
  <motion.div
    className={className}
    animate={{
      y: [0, -20, 0],
      rotate: [0, 10, -10, 0],
    }}
    transition={{
      duration: 6,
      repeat: Infinity,
      delay,
      ease: "easeInOut",
    }}
  />
);

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24 pb-16 px-4">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <FloatingShape
          className="absolute top-20 left-10 w-20 h-20 rounded-full bg-violet/20 blur-xl"
          delay={0}
        />
        <FloatingShape
          className="absolute top-40 right-20 w-32 h-32 rounded-full bg-coral/20 blur-xl"
          delay={1}
        />
        <FloatingShape
          className="absolute bottom-40 left-1/4 w-24 h-24 rounded-full bg-teal/20 blur-xl"
          delay={2}
        />
        <FloatingShape
          className="absolute bottom-20 right-1/3 w-16 h-16 rounded-full bg-yellow/30 blur-xl"
          delay={3}
        />
        <FloatingShape
          className="absolute top-1/3 left-1/3 w-12 h-12 rounded-2xl bg-primary/10 rotate-45"
          delay={0.5}
        />
        <FloatingShape
          className="absolute top-1/4 right-1/4 w-8 h-8 rounded-full bg-coral/30"
          delay={1.5}
        />
      </div>

      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold mb-6"
            >
              <Sparkles size={18} />
              <span>Welcome to my portfolio</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6"
            >
              Building the Web,{" "}
              <span className="text-gradient">Full Stack Style</span>{" "}
              <span className="inline-block animate-bounce">🚀</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0"
            >
              I am <span className="font-bold text-foreground">Ali Mohamed Hassan</span>, a passionate
              Software Engineer mastering the art of code across multiple frameworks.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <Button
                size="lg"
                className="gradient-primary text-primary-foreground font-bold rounded-xl shadow-playful hover:shadow-float hover:scale-105 transition-all duration-300"
                asChild
              >
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2" size={20} />
                  View My Code
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                asChild
              >
                <a href="mailto:ali.mohammedd.info@gmail.com">
                  <Mail className="mr-2" size={20} />
                  Email Me
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Animated Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Central Circle */}
              <motion.div
                className="absolute inset-8 rounded-full gradient-primary shadow-float"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              
              {/* Avatar/Code Icon */}
              <motion.div
                className="absolute inset-12 rounded-full bg-card shadow-card flex items-center justify-center"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Code2 size={80} className="text-primary" />
              </motion.div>

              {/* Floating Elements */}
              <motion.div
                className="absolute -top-4 left-1/2 -translate-x-1/2 p-3 rounded-2xl bg-coral shadow-card"
                animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0 }}
              >
                <Rocket size={24} className="text-coral-foreground" />
              </motion.div>

              <motion.div
                className="absolute top-1/4 -right-4 p-3 rounded-2xl bg-teal shadow-card"
                animate={{ y: [0, -12, 0], rotate: [0, -10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
              >
                <Code2 size={24} className="text-teal-foreground" />
              </motion.div>

              <motion.div
                className="absolute bottom-1/4 -left-4 p-3 rounded-2xl bg-yellow shadow-card"
                animate={{ y: [0, -10, 0], rotate: [0, 15, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              >
                <Sparkles size={24} className="text-yellow-foreground" />
              </motion.div>

              <motion.div
                className="absolute -bottom-2 left-1/3 p-3 rounded-2xl bg-violet shadow-card"
                animate={{ y: [0, -8, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, delay: 1.5 }}
              >
                <Github size={24} className="text-violet-foreground" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
