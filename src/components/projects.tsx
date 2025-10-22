import { Briefcase, ExternalLink, Github } from "lucide-react";

const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack marketplace with real-time inventory, payment processing, and admin dashboard",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      demo: "#",
      github: "#"
    },
    {
      title: "AI Task Manager",
      description: "Smart productivity app with ML-powered task prioritization and natural language processing",
      tech: ["Next.js", "Python", "TensorFlow", "PostgreSQL"],
      demo: "#",
      github: "#"
    },
    {
      title: "Real-time Analytics",
      description: "Live data visualization platform with WebSocket connections and interactive charts",
      tech: ["Vue.js", "D3.js", "Redis", "Docker"],
      demo: "#",
      github: "#"
    }
  ];

const Projects = () => (
    <section id="projects" className="relative py-24 px-6 bg-slate-900/50">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Featured Projects
              </span>
            </h2>
            <p className="text-gray-400 text-lg">Showcasing my best work and side projects</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 hover:border-purple-500/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/10"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative p-8">
                  <div className="mb-4 w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-purple-300 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-400 mb-6 line-clamp-2">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm">
                    <a
                      href={project.demo}
                      className="flex items-center gap-1.5 text-gray-400 hover:text-purple-300 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                    <a
                      href={project.github}
                      className="flex items-center gap-1.5 text-gray-400 hover:text-purple-300 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
    </section>
);

export default Projects;