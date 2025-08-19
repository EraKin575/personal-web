import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail } from "lucide-react"

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-background">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h1
          className="text-5xl md:text-7xl font-bold text-foreground mb-6"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Tejas Kumar
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          An aspiring Backend Engineer | <span className="text-accent font-semibold">Gopher</span>{" "}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button size="lg" className="bg-accent hover:bg-accent/90">
            <Mail className="mr-2 h-4 w-4" />
            <a href="mailto:tejaskumar574@gmail.com">Get In Touch</a>
          </Button>
          <div className="flex gap-4">
            <Button variant="outline" size="lg" asChild>
              <a href="https://github.com/EraKin575" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" />
                GitHub
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="https://linkedin.com/in/tejaskumar574" target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-2 h-4 w-4" />
                LinkedIn
              </a>
            </Button>
          </div>
        </div>
        <div className="text-muted-foreground">
          <p>Open Source Contributor | Backend Engineer</p>
        </div>
      </div>
    </section>
  )
}
