import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "Neo4j Certified Professional",
    issuer: "Neo4j GraphAcademy",
    link: "https://graphacademy.neo4j.com/c/c44ddc9c-a8ee-42ab-814a-1b245c6326d4/",
  },
  {
    title: "Postman API Fundamentals Student Expert",
    issuer: "Postman",
    link: "https://api.badgr.io/public/assertions/1reGBvj0RFOwL30cGXrrVA",
  },
  {
    title: "Introduction to Generative AI",
    issuer: "Google Cloud Skills Boost",
    link: "https://www.cloudskillsboost.google/public_profiles/8cb9ba37-44e5-4d51-b421-040e270e2532/badges/16353804?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    title: "AI Tools Workshop",
    issuer: "Be10x",
    link: "https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd0997366697",
  },
  {
    title: "Education with AI Tools",
    issuer: "Knowledge Consortium of Gujarat",
    link: null,
  },
  {
    title: "21st Century Employability Skills Program - Advanced",
    issuer: "Wadhwani Foundation",
    link: "https://web.certificate.wfglobal.org/en/certificate?certificateId=65c5056020482166cbf1084c",
  },
  {
    title: "Scrum Master with AI: PSM Certification & Interview Guide",
    issuer: "Udemy",
    link: "https://www.udemy.com/certificate/UC-1706ce13-6f08-4a69-9479-a35ecf954062/",
  },
  {
    title: "Project Associate Certification Programme",
    issuer: "Reliance Foundation Skilling Academy through Skill India Digital Hub",
    link: null,
  },
];

const Certifications = () => {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-accent/5 to-background" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Award className="w-8 h-8 text-primary" />
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
              Certifications
            </h2>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional certifications and achievements
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card/50 backdrop-blur-sm border-border/50 animate-fade-in group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col h-full">
                <div className="flex items-start gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1 text-foreground group-hover:text-primary transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                  </div>
                </div>

                {cert.link && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-auto w-full group-hover:border-primary group-hover:text-primary transition-colors"
                    onClick={() => window.open(cert.link, "_blank", "noopener,noreferrer")}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Certificate
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
