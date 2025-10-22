
const skills = [
    { category: "Frontend", items: ["React", "Angular", "AngularJS", "TypeScript", "JavaScript", "Next.js", "Tailwind CSS", "Sass" ] },
    { category: "Backend", items: ["Node.js", "C#", ".NET", "PostgreSQL", "MongoDB", "Redis", "T-SQL", "RabbitMQ", "MassTransit"] },
    { category: "Tools & Cloud", items: ["Docker", "AWS", "Git", "GitHub", "BitBucket", "CI/CD", "TFS", "Atlassian Tools" ] }
];

const About = () => (
      <section id="about" className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                About Me
              </span>
            </h2>
            <p className="text-gray-400 text-lg">Turning ideas into reality through code</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <div className="p-8 rounded-2xl bg-gradient-to-br from-purple-500/5 to-blue-500/5 border border-white/10 hover:border-purple-500/20 transition-colors">
                <h3 className="text-2xl font-semibold mb-4 text-purple-300">Who I Am</h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  I'm a passionate full-stack developer with over 10 years of experience in building 
                  web applications. My journey began with curiosity about how websites work and has 
                  evolved into expertise in creating sophisticated digital solutions.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  I specialize in JavaScript ecosystems, cloud architecture, and modern development 
                  practices. I love tackling complex problems and turning them into simple, beautiful 
                  solutions that users love.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {['Problem Solver', 'Team Player', 'Fast Learner', 'Creative Thinker'].map((trait) => (
                  <span
                    key={trait}
                    className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 text-sm hover:scale-105 transition-transform"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {skills.map((skill) => (
                <div
                  key={skill.category}
                  className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 hover:border-purple-500/20 transition-all duration-300"
                >
                  <h3 className="text-xl font-semibold mb-4 flex items-center">
                    <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                    {skill.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1.5 text-sm rounded-lg bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-purple-500/10 transition-all"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
)

export default About;