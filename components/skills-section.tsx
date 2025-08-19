import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const skillCategories = [
  {
    category: "Backend Development",
    skills: ["Go", "Python", "JavaScript", "REST APIs"],
  },
  {
    category: "DevOps & Cloud",
    skills: ["Kubernetes", "Docker", "GCP", "Jenkins", "GitHub Actions"],
  },
  {
    category: "Databases & Caching",
    skills: ["PostgreSQL", "MySQL"],
  },
  {
    category: "Observability",
    skills: ["Prometheus", "Grafana", "Wireshark", "Logging", "Monitoring"],
  },
  {
    category: "Practices",
    skills: ["Agile Development", "Open Source", "System Design"],
  },
]

export function SkillsSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16" style={{ fontFamily: "var(--font-heading)" }}>
          Technical Skills
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg text-accent">{category.category}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <Badge
                      key={i}
                      variant="secondary"
                      className="bg-background text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                    >
                      {skill}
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
