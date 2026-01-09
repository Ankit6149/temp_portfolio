import { Mail, Linkedin, Github, Instagram, ArrowUpRight } from "lucide-react"

const contactLinks = [
  {
    label: "Email",
    value: "ankitbhardwaj80100@gmail.com",
    href: "mailto:ankitbhardwaj80100@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "Ankit Bhardwaj",
    href: "https://www.linkedin.com/in/ankit-bhardwaj-6b9b62221/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "Ankit6149",
    href: "https://github.com/Ankit6149",
    icon: Github,
  },
  {
    label: "Instagram",
    value: "ankit.bh_",
    href: "https://www.instagram.com/ankit.bh_/",
    icon: Instagram,
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6 bg-card/50">
      <div className="container mx-auto max-w-2xl text-center">
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-6" />
          <p className="text-muted-foreground leading-relaxed">
            If you would like to discuss a project, collaboration opportunity, or just say hi, I'm always down to chat!
          </p>
        </div>

        <div className="space-y-4">
          {contactLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-all group"
            >
              <div className="flex items-center gap-4">
                <link.icon className="w-5 h-5 text-primary" />
                <div className="text-left">
                  <p className="text-sm text-muted-foreground">{link.label}</p>
                  <p className="font-medium group-hover:text-primary transition-colors">{link.value}</p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          ))}
        </div>

        <footer className="mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Ankit Bhardwaj. Built with Next.js & Tailwind CSS.
          </p>
        </footer>
      </div>
    </section>
  )
}
