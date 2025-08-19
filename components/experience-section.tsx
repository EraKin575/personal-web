import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CalendarDays, MapPin } from "lucide-react"

const experiences = [
  {
    company: "HackerRank",
    role: "Software Development Engineer Intern",
    duration: "Jan 2025 – Jun 2025",
    location: "Bengaluru, India",
    achievements: [
      "Optimized execution runtimes and refined language server protocols, reducing backend latency by 20% and improving code execution speed for millions of candidates.",
      "Resolved critical container runtime issues using Prometheus + Grafana monitoring on GCP, improving system reliability and reducing incident response times.",
      "Engineered custom LSPs for JavaScript and TypeScript, enabling seamless IDE support and reducing candidate environment setup issues by 30%.",
      "Enhanced PyPy3 runtime by 30% through a custom pycompile pipeline that decoupled compile and execute logic, improving test case throughput.",
    ],
    technologies: ["Go", "JavaScript", "TypeScript", "Prometheus", "Grafana", "GCP"],
  },
  {
    company: "The Linux Foundation – KubeEdge",
    role: "LFX Mentee",
    duration: "Sep 2024 – Dec 2024",
    location: "Remote",
    achievements: [
      "Implemented workload deployment overrides using label selectors in EdgeApplication CRD, enabling fine-grained scheduling for large-scale edge clusters.",
      "Extended edge controller with targetNodeLabels, improving workload placement accuracy across heterogeneous edge nodes.",
      "Designed a closed-loop flow control system using topology-aware routing, reducing cross-zone latency and improving throughput by 15%.",
      "Integrated Endpoint Slice hints for zone-based load distribution, enhancing traffic balancing in multi-zone environments.",
      "Upstreamed core scheduling feature (PR #5845) adopted by the KubeEdge community.",
    ],
    technologies: ["Go", "Kubernetes", "Edge Computing", "CRD"],
  },
  {
    company: "Keploy",
    role: "Software Development Engineering Intern",
    duration: "Nov 2023 – Jun 2024",
    location: "Remote",
    achievements: [
      "Developed a Go-based deduplication engine that cut CI test duplication by 70%, saving 20+ developer hours weekly.",
      "Implemented automatic re-recording for flaky tests, improving test accuracy by 60% and strengthening CI reliability.",
      "Reverse-engineered MSSQL protocol using Wireshark and built a custom parser to simulate DB calls, enabling backend teams to test without live databases.",
    ],
    technologies: ["Go", "MSSQL", "Wireshark", "CI/CD"],
  },
]
export function ExperienceSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16" style={{ fontFamily: "var(--font-heading)" }}>
          Experience
        </h2>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <CardTitle className="text-xl text-foreground">{exp.role}</CardTitle>
                    <CardDescription className="text-lg font-semibold text-accent">{exp.company}</CardDescription>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <CalendarDays className="h-4 w-4" />
                      {exp.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {exp.location}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-4">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="text-muted-foreground flex items-start gap-2">
                      <span className="text-accent mt-1.5">•</span>
                      {achievement}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, i) => (
                    <Badge key={i} variant="secondary" className="bg-accent/10 text-accent hover:bg-accent/20">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
