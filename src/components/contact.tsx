import { Mail, Github, Linkedin, ArrowRight } from "lucide-react";

const Contact = () => (
    <section id="contact" className="relative py-24 px-6">
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Get In Touch
              </span>
            </h2>
            <p className="text-gray-400 text-lg">Let's discuss your next project</p>
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl border border-white/10 p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-semibold text-purple-300 mb-4">Let's work together</h3>
                  <p className="text-gray-400 leading-relaxed">
                    I'm always interested in hearing about new projects and opportunities. 
                    Whether you have a question or just want to say hi, feel free to reach out!
                  </p>
                </div>

                <div className="space-y-4">
                  <a href="mailto:hello@ryanblaq.dev" className="flex items-center gap-3 text-gray-300 hover:text-purple-300 transition-colors group">
                    <div className="p-2 rounded-lg bg-purple-500/10 group-hover:bg-purple-500/20 transition-colors">
                      <Mail className="w-5 h-5 text-purple-400" />
                    </div>
                    hello@ryanblaq.dev
                  </a>
                  <a href="https://github.com/ryanblaq" className="flex items-center gap-3 text-gray-300 hover:text-purple-300 transition-colors group">
                    <div className="p-2 rounded-lg bg-purple-500/10 group-hover:bg-purple-500/20 transition-colors">
                      <Github className="w-5 h-5 text-purple-400" />
                    </div>
                    github.com/ryanblaq
                  </a>
                  <a href="https://www.linkedin.com/in/ryan-blaquiere" className="flex items-center gap-3 text-gray-300 hover:text-purple-300 transition-colors group">
                    <div className="p-2 rounded-lg bg-purple-500/10 group-hover:bg-purple-500/20 transition-colors">
                      <Linkedin className="w-5 h-5 text-purple-400" />
                    </div>
                    linkedin.com/in/ryan-blaquiere
                  </a>
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-6 rounded-xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/20">
                  <p className="text-sm text-purple-300 font-medium mb-2">Response Time</p>
                  <p className="text-white text-lg">Usually within 24 hours</p>
                </div>
                
                <div className="p-6 rounded-xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/20">
                  <p className="text-sm text-purple-300 font-medium mb-2">Available For</p>
                  <p className="text-white text-lg">Full-time • Remote • Hybrid • On-Site</p>
                </div>

                <a
                  href="mailto:hello@ryanblaq.dev"
                  className="w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl font-semibold hover:shadow-xl hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105 flex items-center justify-center group"
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Send Email
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
);

export default Contact;