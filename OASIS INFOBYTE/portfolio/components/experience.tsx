import { Calendar, MapPin } from "lucide-react"

const experiences = [
  {
    title: "Senior Frontend Developer",
    company: "TechCorp Solutions",
    location: "San Francisco, CA",
    period: "2022 - Present",
    description:
      "Lead frontend development for enterprise web applications serving 100k+ users. Implemented modern React architecture and improved performance by 40%.",
    achievements: [
      "Led a team of 4 developers in rebuilding the main product dashboard",
      "Reduced bundle size by 35% through code splitting and optimization",
      "Implemented comprehensive testing strategy with 90% code coverage",
    ],
  },
  {
    title: "Frontend Developer",
    company: "StartupXYZ",
    location: "Austin, TX",
    period: "2020 - 2022",
    description:
      "Developed responsive web applications using React and TypeScript. Collaborated with design team to create pixel-perfect user interfaces.",
    achievements: [
      "Built 15+ responsive web components used across multiple products",
      "Improved Core Web Vitals scores by 50% through performance optimization",
      "Mentored 2 junior developers and conducted code reviews",
    ],
  },
  {
    title: "Junior Web Developer",
    company: "Digital Agency Pro",
    location: "Remote",
    period: "2019 - 2020",
    description:
      "Created custom websites and web applications for clients across various industries. Gained experience in multiple frameworks and CMS platforms.",
    achievements: [
      "Delivered 20+ client projects on time and within budget",
      "Learned React, Vue.js, and modern development workflows",
      "Contributed to open-source projects and internal tools",
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-20 bg-muted">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair font-bold text-3xl sm:text-4xl text-foreground mb-4">Work Experience</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My professional journey in frontend development
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-border"></div>

          {experiences.map((experience, index) => (
            <div key={index} className="relative mb-12 last:mb-0">
              {/* Timeline dot */}
              <div className="absolute left-2 md:left-1/2 md:transform md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background"></div>

              {/* Content */}
              <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:ml-1/2 md:pl-12"}`}>
                <div className="bg-card rounded-lg p-6 border border-border hover:shadow-lg transition-shadow">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                    <h3 className="font-semibold text-xl text-card-foreground">{experience.title}</h3>
                    <div className="flex items-center text-sm text-muted-foreground mt-1 sm:mt-0">
                      <Calendar className="w-4 h-4 mr-1" />
                      {experience.period}
                    </div>
                  </div>

                  <div className="flex items-center text-primary font-medium mb-2">
                    <span>{experience.company}</span>
                  </div>

                  <div className="flex items-center text-sm text-muted-foreground mb-4">
                    <MapPin className="w-4 h-4 mr-1" />
                    {experience.location}
                  </div>

                  <p className="text-muted-foreground mb-4 leading-relaxed">{experience.description}</p>

                  <div className="space-y-2">
                    <h4 className="font-medium text-card-foreground">Key Achievements:</h4>
                    <ul className="space-y-1">
                      {experience.achievements.map((achievement, achievementIndex) => (
                        <li key={achievementIndex} className="text-sm text-muted-foreground flex items-start">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-2 flex-shrink-0"></span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
