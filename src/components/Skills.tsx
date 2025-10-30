import { Badge } from "@/components/ui/badge";
import { Code2, TestTube, Wrench, MessageSquare, CheckCircle2 } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      category: "Management & Methodologies",
      icon: CheckCircle2,
      skills: ["Project Management", "Agile & Scrum Methodologies", "PSM Certified"],
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      category: "Testing",
      icon: TestTube,
      skills: ["Automation Testing", "Manual Testing", "QA Documentation"],
      gradient: "from-violet-500 to-purple-500"
    },
    {
      category: "Web & Mobile",
      icon: Code2,
      skills: ["Flutter", "Android Studio (Java)", "HTML", "CSS", "PHP", "SQL", "JavaScript"],
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      category: "Tools & APIs",
      icon: Wrench,
      skills: ["Postman", "Google Gemini", "Firebase", "MySQL"],
      gradient: "from-orange-500 to-amber-500"
    },
    {
      category: "Soft Skills",
      icon: MessageSquare,
      skills: ["Team Collaboration", "Problem Solving", "Communication", "Time Management", "Market Research"],
      gradient: "from-pink-500 to-rose-500"
    }
  ];

  return (
    <section id="skills" className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(120,119,198,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(120,119,198,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="absolute top-20 left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-blob" />
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-secondary/5 rounded-full blur-3xl animate-blob" style={{ animationDelay: '2s' }} />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Technical Skills & <span className="text-gradient">Expertise</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit spanning project management, development, and quality assurance
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={index}
              className="bg-card/80 backdrop-blur-sm p-8 rounded-2xl shadow-custom hover:shadow-2xl transition-all duration-500 border-2 border-border hover:border-primary/30 group relative overflow-hidden animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient background on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-accent/0 group-hover:from-primary/5 group-hover:to-accent/5 transition-all duration-500" />
              
              <div className="relative z-10">
                {/* Icon header */}
                <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-primary/20 group-hover:border-primary/40 transition-colors">
                  <div className={`w-12 h-12 bg-gradient-to-br ${category.gradient} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold group-hover:text-primary transition-smooth">
                    {category.category}
                  </h3>
                </div>
                
                {/* Skills badges */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge 
                      key={skillIndex}
                      variant="secondary"
                      className="px-4 py-2 text-sm bg-gradient-primary text-white hover:scale-110 hover:shadow-lg transition-all duration-300 cursor-default shadow-sm relative group/badge overflow-hidden"
                    >
                      <span className="relative z-10">{skill}</span>
                      <div className="absolute inset-0 bg-white/0 group-hover/badge:bg-white/10 transition-colors" />
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Corner accent */}
              <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-primary opacity-0 group-hover:opacity-10 rounded-full blur-2xl transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
