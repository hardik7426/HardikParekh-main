import { Target, Users, TrendingUp, Sparkles, Download } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const About = () => {
  const focuses = [
    {
      icon: Users,
      title: "Narrative",
      description: "Currently pursuing my Bachelor of Technology (B.Tech) in Computer Engineering at RK University, I am building a strong foundation in both technical and management skills to bridge the gap between development and leadership.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Target,
      title: "Mission",
      description: "I focus on bridging the gap between technology and management by delivering efficient, quality-driven, and user-centric solutions using modern frameworks like Flutter and Node.js. I thrive on teamwork, adaptability, and continuous learning to drive innovation and project success.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: TrendingUp,
      title: "Goal",
      description: "Open to opportunities in Project Management, QA Automation, Scrum Mastery, Frontend & Web Development. I aim to contribute to impactful projects while continuously expanding my skill set and industry expertise.",
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="about" className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Get to know me</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Passionate about creating innovative solutions through technology and effective project management
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {focuses.map((focus, index) => (
            <Card 
              key={index}
              className="p-8 hover:shadow-2xl transition-all duration-500 bg-card border-2 hover:border-primary/30 group relative overflow-hidden animate-fade-in backdrop-blur-sm"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-accent/5 transition-all duration-500" />
              
              <div className="relative z-10">
                <div className="mb-6">
                  <div className={`w-20 h-20 bg-gradient-to-br ${focus.color} rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg relative`}>
                    <focus.icon className="w-9 h-9 text-white" />
                    <div className="absolute inset-0 rounded-2xl bg-white/0 group-hover:bg-white/10 transition-all duration-500" />
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-smooth">
                  {focus.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {focus.description}
                </p>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-primary group-hover:w-full transition-all duration-500" />
              </div>
            </Card>
          ))}
        </div>

        {/* Download Resume Button */}
        <div className="flex justify-center mt-16 animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <Button 
            size="lg"
            className="bg-gradient-primary hover:opacity-90 hover:scale-105 transition-all duration-300 shadow-xl group"
            onClick={() => {
              const link = document.createElement('a');
              link.href = '/Hardik_Resume.pdf';
              link.download = 'Hardik_Resume.pdf';
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }}
          >
            <Download className="w-5 h-5 mr-2 group-hover:animate-bounce" />
            Download Resume
          </Button>
        </div>
      </div>
    </section>
  );
};

export default About;
