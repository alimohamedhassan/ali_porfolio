import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Twitter, Heart, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const socialLinks = [
  { name: "GitHub", icon: Github, href: "https://github.com", color: "hover:bg-foreground hover:text-background" },
  { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com", color: "hover:bg-[#0077B5] hover:text-white" },
  { name: "Twitter", icon: Twitter, href: "https://twitter.com", color: "hover:bg-[#1DA1F2] hover:text-white" },
];

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet/5 to-coral/5" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-primary/5 to-transparent" />

      <div className="container mx-auto max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          {/* Main CTA */}
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6"
          >
            Let's build something{" "}
            <span className="text-gradient-rainbow">fun together!</span>{" "}
            <span className="inline-block animate-wiggle">🎉</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
          >
            Got a project in mind? Want to collaborate? Or just want to say hi? 
            I'd love to hear from you!
          </motion.p>

          {/* Email Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <Button
              size="lg"
              className="gradient-primary text-primary-foreground font-bold rounded-xl shadow-playful hover:shadow-float hover:scale-105 transition-all duration-300 text-lg px-8 py-6"
              asChild
            >
              <a href="mailto:ali.mohammedd.info@gmail.com">
                <Send className="mr-2" size={24} />
                ali.mohammedd.info@gmail.com
              </a>
            </Button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex justify-center gap-4 mb-16"
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
                className={`p-4 rounded-2xl bg-muted text-muted-foreground transition-all duration-300 ${social.color}`}
                title={social.name}
              >
                <social.icon size={24} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center border-t border-border pt-8"
        >
          <p className="text-muted-foreground flex items-center justify-center gap-2">
            Made with <Heart size={18} className="text-coral animate-bounce" fill="currentColor" /> by Ali Mohamed Hassan
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            © {new Date().getFullYear()} Ali.Dev. All rights reserved.
          </p>
        </motion.footer>
      </div>
    </section>
  );
};

export default Contact;
