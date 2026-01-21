import { motion } from "framer-motion";
import { ExternalLink, Github, Folder } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with real-time inventory, payment processing, and admin dashboard.",
    tags: ["Laravel", "React", "PostgreSQL", "Stripe"],
    color: "from-violet to-coral",
  },
  {
    title: "Task Management App",
    description: "Collaborative project management tool with real-time updates, team features, and analytics.",
    tags: ["Spring Boot", "React", "MongoDB", "WebSocket"],
    color: "from-coral to-yellow",
  },
  {
    title: "AI Content Generator",
    description: "Smart content creation platform powered by AI with scheduling and multi-platform publishing.",
    tags: ["Node.js", "React", "OpenAI", "Redis"],
    color: "from-teal to-violet",
  },
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.15 }}
    viewport={{ once: true }}
    whileHover={{ y: -10 }}
    className="group relative"
  >
    {/* Gradient Border Effect */}
    <div className={`absolute -inset-0.5 bg-gradient-to-r ${project.color} rounded-3xl opacity-50 group-hover:opacity-100 blur transition-opacity duration-300`} />
    
    <div className="relative bg-card rounded-3xl p-6 md:p-8 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 rounded-2xl bg-gradient-to-r from-primary/10 to-coral/10">
          <Folder size={28} className="text-primary" />
        </div>
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-xl bg-muted/50 text-muted-foreground hover:text-primary transition-colors"
          >
            <Github size={20} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-xl bg-muted/50 text-muted-foreground hover:text-coral transition-colors"
          >
            <ExternalLink size={20} />
          </motion.button>
        </div>
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold mb-3 group-hover:text-gradient transition-all duration-300">
        {project.title}
      </h3>
      <p className="text-muted-foreground flex-grow mb-6">
        {project.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 text-sm font-semibold rounded-full bg-muted text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
);

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-coral/10 text-coral font-semibold mb-4">
            <Folder size={18} />
            Featured Work
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold">
            My <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            A selection of projects that showcase my skills and passion for building great products.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            asChild
          >
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Github className="mr-2" size={20} />
              View All Projects
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
