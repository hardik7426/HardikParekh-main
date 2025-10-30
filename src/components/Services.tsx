import { Card } from "@/components/ui/card";
import { CheckCircle2, Users, Lightbulb, Target, ArrowRight } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Target,
      title: "Project Management",
      description: "End-to-end project management using Agile and Scrum methodologies to deliver projects on time and within budget.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: CheckCircle2,
      title: "Agile & Scrum Methodologies",
      description: "PSM certified professional implementing agile practices, sprint planning, and continuous improvement frameworks.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Users,
      title: "Team Collaboration & Communication",
      description: "Fostering effective team communication, stakeholder management, and cross-functional collaboration.",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: Lightbulb,
      title: "Problem Solving & Process Optimization",
      description: "Identifying bottlenecks, implementing efficient workflows, and driving operational excellence.",
      gradient: "from-emerald-500 to-teal-500"
    }
  ];

  return (
    <section id="services" className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.05),transparent_70%)]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            What I <span className="text-gradient">Offer</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive services spanning project management, quality assurance, and development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="p-8 text-center hover:shadow-2xl transition-all duration-500 border-2 hover:border-primary/40 group bg-card/80 backdrop-blur-sm relative overflow-hidden animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient background on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-accent/0 group-hover:from-primary/10 group-hover:to-accent/5 transition-all duration-500" />
              
              <div className="relative z-10">
                <div className="mb-6 flex justify-center">
                  <div className={`w-24 h-24 bg-gradient-to-br ${service.gradient} rounded-3xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg relative`}>
                    <service.icon className="w-11 h-11 text-white relative z-10" />
                    <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 rounded-3xl transition-all duration-500" />
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-smooth min-h-[3.5rem] flex items-center justify-center">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Animated arrow on hover */}
                <div className="flex items-center justify-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                  <span className="text-sm font-medium">Learn more</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Corner decoration */}
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-primary opacity-0 group-hover:opacity-10 rounded-full blur-2xl transition-opacity duration-500" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
