import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "The Wild Oasis Website",
    description:
      "A modern cabin booking platform built with Next.js App Router, Supabase, Tailwind CSS, and NextAuth.js. Browse cabins, book stays, and manage reservations seamlessly.",
    tech: ["Next.js", "Supabase", "Tailwind CSS", "NextAuth.js"],
    github: "https://github.com/Ankit6149/the-wild-oasis-website",
    stars: 1,
  },
  {
    title: "Credit Card Recommendation System",
    description:
      "AI-driven web app for personalized credit card recommendations based on income, spending habits, and user preferences.",
    tech: ["JavaScript", "AI/ML", "React"],
    github: "https://github.com/Ankit6149/credit-card-recommendation-system",
    stars: 1,
  },
  {
    title: "The Wild Oasis (Admin)",
    description:
      "Modern hotel management app built with React, React Query, and Supabase. Features booking system, cabin management, analytics dashboard, and dark mode.",
    tech: ["React", "React Query", "Supabase", "Styled Components"],
    github: "https://github.com/Ankit6149/the-wild-oasis",
    stars: 1,
  },
  {
    title: "Fast React Pizza Co",
    description:
      "A modern pizza ordering web app built with React, Redux Toolkit, and Vite. Features dynamic menus, real-time order tracking, and optimized state management.",
    tech: ["React", "Redux Toolkit", "Vite", "Tailwind CSS"],
    github: "https://github.com/Ankit6149/fast-react-pizza-co",
    stars: 1,
  },
  {
    title: "Forkify Recipe App",
    description:
      "A JavaScript-powered recipe search app using the Forkify API. Users can search for recipes, view ingredient details, and adjust servings.",
    tech: ["JavaScript", "Sass", "Parcel", "API"],
    github: "https://github.com/Ankit6149/forkify_recipeApp",
    stars: 1,
  },
  {
    title: "React Quiz",
    description:
      "An interactive quiz application built with React and useReducer. Features a global timer, dynamic question handling, and automatic result screen.",
    tech: ["React", "useReducer", "CSS"],
    github: "https://github.com/Ankit6149/ReactQuiz",
    stars: 1,
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="container mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-4">Featured Projects</h2>
          <div className="w-16 h-1 bg-primary" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <article
              key={index}
              className="group p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">{project.title}</h3>
                <div className="flex items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={`Visit ${project.title}`}
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, techIndex) => (
                  <span key={techIndex} className="px-2 py-1 text-xs rounded bg-primary/10 text-primary">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
