import { Code2, Music, Mic, Brain, Laptop, Rocket, Settings, Star, Cpu } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const interests = [
  {
    icon: Mic,
    title: "Singing",
    description: "Expressing emotions through melodies and vocals",
  },
  {
    icon: Music,
    title: "Guitarist",
    description: "Creating rhythms and harmonies on strings",
  },
  {
    icon: Code2,
    title: "Coder",
    description: "Building digital solutions with 9+ projects",
  },
  {
    icon: Brain,
    title: "ML Enthusiast",
    description: "Aspiring to master machine learning",
  },
];

export function About() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A creative developer blending artistry with technology
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {interests.map((interest, index) => (
            <Card
              key={interest.title}
              className="hover-lift hover-glow transition-all duration-300 border-2 animate-slide-up cursor-pointer"
              style={{ animationDelay: `${index * 100}ms`, opacity: 0, animationFillMode: "forwards" }}
            >
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                    <interest.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{interest.title}</h3>
                  <p className="text-muted-foreground">{interest.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-4xl mx-auto animate-fade-in" style={{ animationDelay: "0.5s", opacity: 0, animationFillMode: "forwards" }}>
          <Card className="border-2 hover-glow transition-all duration-300">
            <CardContent className="pt-8 pb-8">
              <h3 className="text-3xl font-bold mb-6 text-center gradient-text">Professional Journey</h3>
              <div className="grid md:grid-cols-2 gap-6">

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
                      <Laptop className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Frontend Developer</h4>
                      <p className="text-muted-foreground text-sm">
                        Specialized in creating modern, responsive web applications with React, TypeScript, and Tailwind CSS
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
                      <Rocket className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">9+ Projects Delivered</h4>
                      <p className="text-muted-foreground text-sm">
                        Successfully built and deployed various web applications, from landing pages to complex interactive platforms
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
                      <Settings className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Backend Development</h4>
                      <p className="text-muted-foreground text-sm">
                        Currently mastering server-side technologies, databases, and API development
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
                      <Star className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Full Stack Journey</h4>
                      <p className="text-muted-foreground text-sm">
                        Actively working towards becoming a complete full-stack developer with end-to-end capabilities
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
                      <Cpu className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Machine Learning Aspirations</h4>
                      <p className="text-muted-foreground text-sm">
                        Ultimate goal is to master ML and AI, combining software engineering with data science
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
                      <Music className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Creative Balance</h4>
                      <p className="text-muted-foreground text-sm">
                        Balancing technical expertise with artistic pursuits in singing and guitar
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
