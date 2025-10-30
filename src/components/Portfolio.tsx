import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Sparkles } from "lucide-react";
import eventAppImage from "@/assets/project-event-app.jpg";
import digiGaamImage from "@/assets/project-digi-gaam.jpg";
import bloodBankImage from "@/assets/project-blood-bank.jpg";
import quizAppImage from "@/assets/project-quiz-app.jpg";
import codeSamratImage from "@/assets/project-code-samrat.jpg";
import virtualPainterImage from "@/assets/project-virtual-painter.jpg";

const Portfolio = () => {
  const projects = [
    {
      title: "University Event Management App",
      description: "Built a Flutter-based event app for RK University to manage college fests with online registration, result automation, digital payments, and real-time updates.",
      tech: ["Flutter", "Firebase", "Android Studio"],
      playStoreLink: "https://play.google.com/store/apps/details?id=com.rku.technoplanet.app",
      githubLink: null,
      image: eventAppImage
    },
    {
      title: "My Digi Gaam - Full-Stack PHP Portal",
      description: "A comprehensive community web portal built with PHP, MySQL, and JavaScript. Features a modern, secure, dual-interface system (User Dashboard & Admin Panel) with full CRUD management.",
      tech: ["PHP", "MySQL", "JavaScript", "HTML/CSS"],
      playStoreLink: null,
      githubLink: "https://github.com/hardik7426/my-digi-gaam",
      image: digiGaamImage
    },
    {
      title: "Blood Bank Management System",
      description: "A web app to manage donor data, blood requests, Camp Request/Add Camp and donations. Included secure login, admin panel, and real-time database operations.",
      tech: ["PHP", "MySQL", "HTML/CSS"],
      playStoreLink: null,
      githubLink: "https://github.com/hardik7426/blood_bank_app",
      image: bloodBankImage
    },
    {
      title: "C# Windows Forms Quiz Application",
      description: "This desktop app provides a complete quiz system with role-based access for students and administrators. Features secure login, admin panel for managing users and questions, student quiz portal with randomized questions, instant scoring, and JSON-based data persistence.",
      tech: ["C#", "Windows Forms", ".NET", "JSON"],
      playStoreLink: null,
      githubLink: "https://github.com/hardik7426/QuizApplication--.net-",
      image: quizAppImage
    },
    {
      title: "Kon Banega Code Samrat - Admin Panel",
      description: "A fully functional Admin Panel System built for managing a coding quiz platform. Features a clean UI for handling users, questions, exams, results, and performance insights with CRUD operations, secure login, and role-based access.",
      tech: ["PHP", "MySQL", "JavaScript", "HTML/CSS"],
      playStoreLink: null,
      githubLink: "https://github.com/hardik7426/Kon_Banega_Code_Samrat_Panel",
      image: codeSamratImage
    },
    {
      title: "AI Virtual Painter using Hand Tracking",
      description: "AI-based Virtual Painter that lets users draw on the screen using just hand gestures, without a mouse or stylus. Features hand tracking & gesture recognition, real-time AI-driven interaction, color selection, and erase functionality with an interactive UI.",
      tech: ["Python", "OpenCV", "MediaPipe"],
      playStoreLink: null,
      githubLink: "https://github.com/hardik7426/AI_Virtual_Painter",
      image: virtualPainterImage
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Recent Work</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of real-world applications built with modern technologies
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={index}
              className="p-6 hover:shadow-2xl transition-all duration-500 border-2 hover:border-primary/40 group overflow-hidden backdrop-blur-sm animate-fade-in relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-accent/0 group-hover:from-primary/5 group-hover:to-accent/5 transition-all duration-500" />
              
              <div className="relative z-10">
                <div className="mb-4">
                  <div className="w-full h-48 rounded-2xl mb-4 overflow-hidden relative group/img shadow-lg">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 group-hover/img:from-primary/10 group-hover/img:to-accent/10 transition-all duration-500" />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-smooth">
                    {project.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="px-3 py-1.5 bg-muted hover:bg-primary/10 text-xs rounded-full font-medium transition-colors cursor-default border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  {project.playStoreLink && (
                    <Button 
                      size="sm"
                      className="flex-1 bg-gradient-primary hover:opacity-90 hover:scale-105 transition-all duration-300 shadow-md"
                      asChild
                    >
                      <a href={project.playStoreLink} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Play Store
                      </a>
                    </Button>
                  )}
                  {project.githubLink && (
                    <Button 
                      size="sm"
                      variant="outline"
                      className="flex-1 hover:scale-105 transition-all duration-300 hover:border-primary/50"
                      asChild
                    >
                      <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        GitHub
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
