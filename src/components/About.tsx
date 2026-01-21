import { motion } from "framer-motion";
import { Heart, Coffee, Zap } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 px-4 relative">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal/10 text-teal font-semibold mb-4">
            <Heart size={18} />
            About Me
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold">
            A Little <span className="text-gradient">About Me</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8 md:p-12 shadow-card relative overflow-hidden"
        >
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-coral/10 blur-2xl" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-violet/10 blur-2xl" />

          <div className="relative z-10">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
              I'm a <span className="font-bold text-foreground">versatile developer</span> who doesn't stick 
              to just one stack. From backend logic to frontend magic, I handle it all. My passion lies in 
              creating seamless, beautiful, and performant web applications that make users smile.
            </p>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              With expertise spanning multiple languages and frameworks, I bring a unique perspective to 
              every project. Whether it's crafting robust APIs, designing intuitive interfaces, or 
              optimizing database queries – I've got you covered!
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <motion.div
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-coral/10 text-coral font-semibold"
              >
                <Coffee size={20} />
                <span>Coffee Enthusiast</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, rotate: -2 }}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-violet/10 text-violet font-semibold"
              >
                <Zap size={20} />
                <span>Problem Solver</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-teal/10 text-teal font-semibold"
              >
                <Heart size={20} />
                <span>Code Lover</span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
