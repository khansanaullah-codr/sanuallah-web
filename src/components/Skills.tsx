import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

// Import your SVG icons as React components
import cpp from "../assets/cpp.svg";
import javascript from "../assets/javascript.svg";
import typescript from "../assets/typescript.svg";
import java from "../assets/java.svg";
import python from "../assets/python.svg";

// Import emojis for other skill categories
import { FaPaintBrush, FaCog, FaTools } from "react-icons/fa";

const skills = {
  languages: [
    { name: "Python", level: 85, icon: <img src={python} alt="Python" className="w-8 h-8" /> },
    { name: "C++", level: 80, icon: <img src={cpp} alt="C++" className="w-8 h-8" /> },
    { name: "Java", level: 75, icon: <img src={java} alt="Java" className="w-8 h-8" /> },
    { name: "JavaScript", level: 90, icon: <img src={javascript} alt="JavaScript" className="w-8 h-8" /> },
    { name: "TypeScript", level: 85, icon: <img src={typescript} alt="TypeScript" className="w-8 h-8" /> },
  ],
  frontend: [
    "React",
    "Tailwind CSS",
    "HTML5",
    "CSS3",
    "Responsive Design",
    "UI/UX",
  ],
  backend: [
    "Node.js",
    "Express",
    "REST APIs",
    "Database Design",
  ],
  tools: [
    "Git",
    "VS Code",
    "Figma",
    "Chrome DevTools",
  ],
};

export function Skills() {
  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Technical Skills</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Mastering multiple programming languages and modern web technologies
          </p>
        </div>

        {/* Programming Languages */}
        <div className="max-w-4xl mx-auto mb-12">
          <h3 className="text-2xl font-bold mb-6 text-center">Programming Languages</h3>
          <div className="grid gap-4">
            {skills.languages.map((lang, index) => (
              <Card
                key={lang.name}
                className="border-2 hover-lift hover-glow transition-all duration-300 animate-slide-up cursor-pointer group"
                style={{ animationDelay: `${index * 100}ms`, opacity: 0, animationFillMode: "forwards" }}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <span className="text-3xl group-hover:scale-125 transition-transform duration-300">
                      {lang.icon}
                    </span>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold text-lg">{lang.name}</span>
                        <span className="text-sm text-muted-foreground">{lang.level}%</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2.5 overflow-hidden">
                        <div
                          className="h-full gradient-primary rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${lang.level}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Other Skills */}
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          {/* Frontend */}
          <Card
            className="border-2 hover-lift hover-glow transition-all duration-300 animate-slide-up cursor-pointer group"
            style={{ animationDelay: "0.6s", opacity: 0, animationFillMode: "forwards" }}
          >
            <CardContent className="pt-6">
              <div className="text-center mb-4">
                <div className="w-16 h-16 mx-auto mb-3 rounded-full gradient-primary flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
                  <FaPaintBrush />
                </div>
                <h3 className="text-xl font-bold">Frontend</h3>
              </div>
              <div className="flex flex-wrap gap-2 justify-center">
                {skills.frontend.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="text-sm hover:scale-110 transition-transform duration-200 cursor-pointer"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Backend */}
          <Card
            className="border-2 hover-lift hover-glow transition-all duration-300 animate-slide-up cursor-pointer group"
            style={{ animationDelay: "0.7s", opacity: 0, animationFillMode: "forwards" }}
          >
            <CardContent className="pt-6">
              <div className="text-center mb-4">
                <div className="w-16 h-16 mx-auto mb-3 rounded-full gradient-primary flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
                  <FaCog />
                </div>
                <h3 className="text-xl font-bold">Backend</h3>
                <p className="text-xs text-muted-foreground">(Ongoing)</p>
              </div>
              <div className="flex flex-wrap gap-2 justify-center">
                {skills.backend.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="text-sm hover:scale-110 transition-transform duration-200 cursor-pointer"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tools */}
          <Card
            className="border-2 hover-lift hover-glow transition-all duration-300 animate-slide-up cursor-pointer group"
            style={{ animationDelay: "0.8s", opacity: 0, animationFillMode: "forwards" }}
          >
            <CardContent className="pt-6">
              <div className="text-center mb-4">
                <div className="w-16 h-16 mx-auto mb-3 rounded-full gradient-primary flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
                  <FaTools />
                </div>
                <h3 className="text-xl font-bold">Tools</h3>
              </div>
              <div className="flex flex-wrap gap-2 justify-center">
                {skills.tools.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="text-sm hover:scale-110 transition-transform duration-200 cursor-pointer"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
