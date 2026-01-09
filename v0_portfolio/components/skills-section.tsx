const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["C++", "Python", "JavaScript", "SQL"],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "Redux", "HTML/CSS"],
  },
  {
    title: "Backend & Databases",
    skills: ["Node.js", "Express.js", "MongoDB", "MySQL", "Supabase"],
  },
  {
    title: "ML & AI",
    skills: ["TensorFlow", "Keras", "PyTorch", "Deep Learning", "Generative AI"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "Vercel", "VS Code", "Google Cloud", "Azure"],
  },
  {
    title: "Design",
    skills: ["UI/UX Design", "Figma", "Canva", "SEO"],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 px-6 bg-card/50">
      <div className="container mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-4">Skills & Technologies</h2>
          <div className="w-16 h-1 bg-primary" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="space-y-4">
              <h3 className="font-semibold text-primary">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1.5 text-sm rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
