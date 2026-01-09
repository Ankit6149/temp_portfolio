import { GraduationCap, Code, Brain, Palette } from "lucide-react"

const highlights = [
  {
    icon: GraduationCap,
    title: "Education",
    description: "BTech in Instrumentation & Control from NSUT, New Delhi (Graduated Dec 2025)",
  },
  {
    icon: Code,
    title: "Web Development",
    description: "Building modern, responsive UIs with React, Next.js, and Tailwind CSS",
  },
  {
    icon: Brain,
    title: "Machine Learning",
    description: "Exploring Deep Learning, NLP, and AI-driven solutions for real-world problems",
  },
  {
    icon: Palette,
    title: "Creative Soul",
    description: "Passionate about UI/UX design, sketching, and creating beautiful experiences",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="container mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-4">About Me</h2>
          <div className="w-16 h-1 bg-primary" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="group p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
