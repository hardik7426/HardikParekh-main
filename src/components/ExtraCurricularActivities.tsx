import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, Github, ExternalLink, Sparkles } from "lucide-react";

const ExtraCurricularActivities = () => {
  const activities = [
    {
      title: "RK University AI Data Center Exhibition",
      role: "AI Virtual Painter Exhibition - Presenter & Volunteer",
      date: "September 26-27, 2025",
      venue: "RK University AI Data Center Exhibition",
      description: "Presented AI Virtual Painter—a real-time, touchless drawing application using hand gestures. The project demonstrates how computer vision and natural movement create intuitive interfaces for hands-free digital interaction.",
      highlights: [
        "Touchless Control using MediaPipe Hand Tracking with 21 key hand landmarks",
        "Intuitive 'Pinch' gesture interface with index finger as precise cursor",
        "Real-time Color, Brush Size, and Shape selection (Line, Rectangle, Circle)",
        "Low-cost Virtual Smartboard for presentations, teaching, and accessible design"
      ],
      impact: "Students from schools and colleges explored real-world AI applications across healthcare, robotics, agriculture, and smart city solutions. Inspired young minds to dive into AI & Data Science.",
      githubLink: "https://github.com/hardik7426/AI_Virtual_Painter",
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Kaun Banega Code Samrat (KBCS)",
      role: "Organizer & Developer",
      date: "September 15, 2023",
      venue: "SOE Building, RK University",
      occasion: "National Engineer's Day",
      description: "Successfully organized and developed the complete tech infrastructure for KBCS—a unique CODE QUIZ competition celebrating National Engineer's Day with 10+ competing teams.",
      highlights: [
        "Live Quiz Panel with MCQs on tech, companies & concepts",
        "Real-time Scoreboard with visual bar charts projected on big screen",
        "Dashboard Controls to manage questions, answers, timers & scores (+10, +20, +50, -5)",
        "Competing teams: Logic Legends, Bug Hunter, Brain Bytes, Stack Smashers, Syntax Master, Function Fanatics"
      ],
      impact: "More than just a quiz—a celebration of coding, collaboration, and creativity. Contributed as both developer and dashboard handler during the live event.",
      githubLink: "https://github.com/hardik7426/Kon_Banega_Code_Samrat_Panel",
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Neuron AI Club – RK University (Leadership Experience)",
      role: "Convener • Coordinator • Treasurer",
      organization: "Student Clubs & Initiatives",
      description: "Led multiple leadership roles, contributing to strategic event planning, team coordination, and financial management for student-driven initiatives. Played a key role in conceptualizing events, aligning teams, and ensuring smooth execution to deliver impactful and engaging student experiences.",
      highlights: [
        "Initiated and led student-centric events, workshops, and activities from ideation to execution",
        "Coordinated cross-functional teams to ensure smooth operations and effective communication",
        "Managed budgeting, financial planning, and resource allocation for events and club initiatives",
        "Ensured operational efficiency, logistics planning, and stakeholder coordination",
        "Enhanced student engagement through innovative programs, competitions, and collaborative events"
      ],
      skillsGained: ["Leadership", "Strategic Planning", "Event Management", "Collaboration & Coordination", "Financial Management", "Communication", "Community Building"],
      impact: "Contributed to strengthening student engagement and campus culture by organizing impactful events, improving participation, and fostering a collaborative learning and innovation environment.",
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="activities" className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Trophy className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Beyond the Code</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Extra-Curricular <span className="text-gradient">Activities</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Leadership, innovation, and community building through tech events and AI initiatives
          </p>
        </div>

        <div className="grid lg:grid-cols-1 gap-8 max-w-5xl mx-auto">
          {activities.map((activity, index) => (
            <Card 
              key={index}
              className="p-8 hover:shadow-2xl transition-all duration-500 border-2 hover:border-primary/40 group overflow-hidden backdrop-blur-sm animate-fade-in relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-accent/0 group-hover:from-primary/5 group-hover:to-accent/5 transition-all duration-500" />
              
              <div className="relative z-10">
                {/* Header with Icon */}
                <div className="flex items-start gap-6 mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-br ${activity.color} rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg flex-shrink-0`}>
                    <Trophy className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-smooth">
                      {activity.title}
                    </h3>
                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                      <span className="px-3 py-1 bg-primary/10 rounded-full font-medium">
                        {activity.role}
                      </span>
                      {activity.date && (
                        <span className="px-3 py-1 bg-muted rounded-full">
                          📅 {activity.date}
                        </span>
                      )}
                      {activity.venue && (
                        <span className="px-3 py-1 bg-muted rounded-full">
                          📍 {activity.venue}
                        </span>
                      )}
                      {activity.organization && (
                        <span className="px-3 py-1 bg-muted rounded-full">
                          🏛️ {activity.organization}
                        </span>
                      )}
                      {activity.occasion && (
                        <span className="px-3 py-1 bg-accent/20 rounded-full font-medium">
                          🎯 {activity.occasion}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {activity.description}
                </p>

                {/* Highlights */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-primary" />
                    Key Highlights
                  </h4>
                  <ul className="space-y-2">
                    {activity.highlights.map((highlight, hIndex) => (
                      <li key={hIndex} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <span className="text-primary mt-1">✓</span>
                        <span className="flex-1">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills Gained (if applicable) */}
                {activity.skillsGained && (
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold mb-3 text-muted-foreground">Skills Gained:</h4>
                    <div className="flex flex-wrap gap-2">
                      {activity.skillsGained.map((skill, sIndex) => (
                        <span 
                          key={sIndex}
                          className="px-3 py-1.5 bg-primary/10 text-xs rounded-full font-medium hover:bg-primary/20 transition-colors cursor-default border border-primary/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Impact */}
                <div className="mb-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
                  <h4 className="text-sm font-semibold mb-2 text-accent">Impact & Recognition</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {activity.impact}
                  </p>
                </div>

                {/* Action Buttons */}
                {activity.githubLink && (
                  <div className="flex gap-2">
                    <Button 
                      size="sm"
                      variant="outline"
                      className="flex-1 hover:scale-105 transition-all duration-300 hover:border-primary/50"
                      asChild
                    >
                      <a href={activity.githubLink} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        View Project
                      </a>
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExtraCurricularActivities;
