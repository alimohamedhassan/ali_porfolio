import { motion } from "framer-motion";
import { Gamepad2 } from "lucide-react";

const backendTech = [
  { name: "PHP", color: "bg-violet/10 text-violet border-violet/30" },
  { name: "Laravel", color: "bg-coral/10 text-coral border-coral/30" },
  { name: ".NET", color: "bg-violet/10 text-violet border-violet/30" },
  { name: "Spring Boot", color: "bg-teal/10 text-teal border-teal/30" },
  { name: "Node.js", color: "bg-teal/10 text-teal border-teal/30" },
];

const frontendTech = [
  { name: "React.js", color: "bg-teal/10 text-teal border-teal/30" },
  { name: "TypeScript", color: "bg-violet/10 text-violet border-violet/30" },
  { name: "Tailwind CSS", color: "bg-teal/10 text-teal border-teal/30" },
  { name: "Next.js", color: "bg-foreground/10 text-foreground border-foreground/30" },
];

const otherTech = [
  { name: "Git", color: "bg-coral/10 text-coral border-coral/30" },
  { name: "Docker", color: "bg-teal/10 text-teal border-teal/30" },
  { name: "PostgreSQL", color: "bg-violet/10 text-violet border-violet/30" },
  { name: "MongoDB", color: "bg-teal/10 text-teal border-teal/30" },
  { name: "Redis", color: "bg-coral/10 text-coral border-coral/30" },
];

const TechBadge = ({ name, color, index }: { name: string; color: string; index: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.5, y: 20 }}
    whileInView={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ duration: 0.4, delay: index * 0.1 }}
    viewport={{ once: true }}
    whileHover={{ 
      scale: 1.1, 
      rotate: Math.random() > 0.5 ? 5 : -5,
      y: -5,
    }}
    whileTap={{ scale: 0.95 }}
    className={`px-6 py-3 rounded-2xl font-bold border-2 cursor-pointer transition-shadow hover:shadow-playful ${color}`}
  >
    {name}
  </motion.div>
);

const TechStack = () => {
  return (
    <section id="skills" className="py-20 px-4 bg-muted/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-violet/5 blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-coral/5 blur-3xl" />
      </div>

      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow/20 text-yellow-foreground font-semibold mb-4">
            <Gamepad2 size={18} />
            The Playground
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold">
            My <span className="text-gradient">Tech Stack</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Hover over the badges to see them bounce! These are the tools I use to bring ideas to life.
          </p>
        </motion.div>

        {/* Backend */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-violet" />
            Backend
          </h3>
          <div className="flex flex-wrap gap-4">
            {backendTech.map((tech, index) => (
              <TechBadge key={tech.name} {...tech} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Frontend */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-coral" />
            Frontend
          </h3>
          <div className="flex flex-wrap gap-4">
            {frontendTech.map((tech, index) => (
              <TechBadge key={tech.name} {...tech} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Other Tools */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-teal" />
            Tools & Databases
          </h3>
          <div className="flex flex-wrap gap-4">
            {otherTech.map((tech, index) => (
              <TechBadge key={tech.name} {...tech} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;
