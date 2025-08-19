import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Github } from "lucide-react"

const projects = [
  {
    title: "KubeEdge Deployment Overrides",
    description:
      "Implemented label-based node affinity scheduling for improved workload placement in edge environments. Contributed feature PR to KubeEdge open-source community.",
    technologies: ["Go", "Kubernetes", "Edge Computing"],
    duration: "Sep 2024 – Dec 2024",
    githubUrl: "https://github.com/kubeedge/kubeedge/pull/5845",
    type: "Open Source Contribution",
  },
  {
    title: "MSSQL Protocol Parser",
    description:
      "Captured and decoded MSSQL traffic using Wireshark, documenting message formats for reverse engineering. Simulated MSSQL responses for backend CI pipelines.",
    technologies: ["Go", "Wireshark", "Protocol Analysis"],
    duration: "Apr 2024 – May 2024",
    type: "Systems Engineering",
  },
  {
    title: "ServiceAccount Controller",
    description:
      "Automated creation of ServiceAccounts and RBAC rules with JWT lifecycle management. Implemented reconciliation and drift detection logic for cluster consistency.",
    technologies: ["Go", "Kubernetes", "Kubebuilder"],
    duration: "Mar 2025",
    githubUrl: "https://github.com/EraKin575/serviceaccountcontroller",
    type: "Kubernetes Operator",
  },
]

export function ProjectsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16" style={{ fontFamily: "var(--font-heading)" }}>
          Featured Projects
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow h-full flex flex-col">
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <CardTitle className="text-lg text-foreground mb-2">{project.title}</CardTitle>
                    <Badge variant="outline" className="text-xs mb-2">
                      {project.type}
                    </Badge>
                  </div>
                </div>
                <CardDescription className="text-sm text-muted-foreground">{project.duration}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <p className="text-muted-foreground mb-4 flex-1">{project.description}</p>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <Badge key={i} variant="secondary" className="bg-accent/10 text-accent hover:bg-accent/20">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  {project.githubUrl && (
                    <Button variant="outline" size="sm" asChild className="w-full bg-transparent">
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        View on GitHub
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
