import { Briefcase, GraduationCap, Calendar, MapPin } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "ERP & App Handling Executive",
      company: "NITMAN GOLD EXPORTS LLP",
      duration: "8 Months",
      description: [
        "Managed ERP systems including QA documentation and employee workflow",
        "Worked closely with team leads to streamline processes and ensure data accuracy"
      ]
    },
    {
      title: "Mobile Application Developer",
      company: "Techbeats Solutions",
      duration: "3 Months",
      description: [
        "Participated in daily offline sessions with real-time guidance from industry mentors",
        "Contributed to an industry-oriented project, learning both frontend UI building and backend integration"
      ]
    },
    {
      title: "Web Development Intern",
      company: "Codizious Technologies",
      duration: "15 Days, Sept 2022",
      description: [
        "Attended an intensive offline web development internship focused on HTML, CSS, and MySQL"
      ]
    }
  ];

  const education = [
    {
      degree: "Bachelor of Technology",
      field: "Computer Engineering",
      institution: "RK University, Rajkot",
      year: "Expected 2027"
    },
    {
      degree: "Diploma",
      field: "Computer Engineering",
      institution: "A.V. Parekh Technical Institute, Rajkot",
      year: "Completed 2022"
    }
  ];

  return (
    <section id="experience" className="py-24 bg-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.05),transparent_50%)]" />
      <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_80%,rgba(255,140,0,0.05),transparent_50%)]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            My <span className="text-gradient">Journey</span>
          </h2>
          <p className="text-lg text-muted-foreground">Professional experience and academic background</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience Timeline */}
          <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center gap-3 mb-8 group">
              <div className="p-4 bg-gradient-primary rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                <Briefcase className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-3xl font-bold">Experience</h3>
            </div>

            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <div key={index} className="relative pl-8 pb-8 border-l-2 border-primary/20 last:pb-0 group">
                  <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-primary shadow-md group-hover:scale-150 transition-transform" />
                  <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-primary animate-ping opacity-0 group-hover:opacity-75" />
                  
                  <div className="bg-card p-6 rounded-2xl shadow-custom hover:shadow-2xl transition-all duration-500 border-2 border-border hover:border-primary/30 backdrop-blur-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-primary opacity-0 group-hover:opacity-10 rounded-full blur-2xl transition-opacity duration-500 -translate-y-16 translate-x-16" />
                    
                    <div className="relative z-10">
                      <h4 className="text-xl font-bold mb-2 group-hover:text-primary transition-smooth">{exp.title}</h4>
                      <p className="text-primary font-semibold mb-1 flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {exp.company}
                      </p>
                      <p className="text-sm text-muted-foreground mb-4 flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {exp.duration}
                      </p>
                      
                      <ul className="space-y-2">
                        {exp.description.map((item, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex gap-3">
                            <span className="text-primary mt-1 text-lg">→</span>
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Timeline */}
          <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center gap-3 mb-8 group">
              <div className="p-4 bg-gradient-secondary rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-3xl font-bold">Education</h3>
            </div>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="relative pl-8 pb-8 border-l-2 border-secondary/20 last:pb-0 group">
                  <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-secondary shadow-md group-hover:scale-150 transition-transform" />
                  <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-secondary animate-ping opacity-0 group-hover:opacity-75" />
                  
                  <div className="bg-card p-6 rounded-2xl shadow-custom hover:shadow-2xl transition-all duration-500 border-2 border-border hover:border-secondary/30 backdrop-blur-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-secondary opacity-0 group-hover:opacity-10 rounded-full blur-2xl transition-opacity duration-500 -translate-y-16 translate-x-16" />
                    
                    <div className="relative z-10">
                      <h4 className="text-xl font-bold mb-2 group-hover:text-secondary transition-smooth">{edu.degree}</h4>
                      <p className="text-secondary font-semibold mb-2">{edu.field}</p>
                      <p className="text-sm text-muted-foreground mb-1 flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {edu.institution}
                      </p>
                      <p className="text-sm font-medium text-primary flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {edu.year}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
