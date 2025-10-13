import { Monitor, Zap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

export function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Projects</h2>
          <p className="text-lg text-muted-foreground">
            Building the web, one project at a time
          </p>
        </div>

        <div
          className="max-w-4xl mx-auto animate-scale-in"
          style={{ animationDelay: "0.3s", opacity: 0, animationFillMode: "forwards" }}
        >
          <Card
            className="border-2 hover-lift hover-glow transition-all duration-300 hover:shadow-2xl cursor-pointer group"
            style={{ transition: "transform 0.3s ease" }}
          >
            <CardHeader className="text-center pb-4">
              <CardTitle className="flex flex-col items-center gap-3">
                <div className="w-24 h-24 rounded-full gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <span className="text-5xl font-bold text-white">9+</span>
                </div>
                <span className="text-3xl">Projects Portfolio</span>
              </CardTitle>
              <CardDescription className="text-lg">
                Successfully completed and deployed web applications
              </CardDescription>
            </CardHeader>
            <CardContent className="transition-transform duration-300 group-hover:-translate-y-2">
              <div className="space-y-6">
                <p className="text-muted-foreground text-center text-lg">
                  From responsive landing pages to complex web applications, I've delivered
                  production-ready solutions using modern technologies and best practices.
                </p>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-muted/50 transition-shadow duration-300 ease-in-out hover:shadow-[0_0_15px_4px_rgba(147,51,234,0.6)]">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Monitor className="h-6 w-6 text-purple-600" />
                      Frontend Excellence
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Pixel-perfect, responsive designs with modern frameworks
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-muted/50 transition-shadow duration-300 ease-in-out hover:shadow-[0_0_15px_4px_rgba(147,51,234,0.6)]">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Zap className="h-6 w-6 text-purple-600" />
                      Performance Focused
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Optimized for speed, SEO, and user experience
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 justify-center">
                  {[
                    "React",
                    "TypeScript",
                    "Tailwind CSS",
                    "Responsive Design",
                    "Modern UI/UX",
                    "Web Performance",
                  ].map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="text-sm cursor-pointer transition-transform transition-colors duration-300 ease-in-out transform hover:-translate-y-1 hover:text-white hover:bg-[#9333ea]"
                      style={{ willChange: 'transform' }}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
