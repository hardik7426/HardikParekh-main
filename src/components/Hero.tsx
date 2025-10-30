import { Button } from "@/components/ui/button";
import { Github, Linkedin, ArrowDown, Sparkles } from "lucide-react";
import profilePicture from "@/assets/profile-picture.png";
const Hero = () => {
  return <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-gradient-hero">
      {/* Enhanced animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-secondary/30 rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-blob" style={{
        animationDelay: '2s'
      }} />
        <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-primary-glow/20 rounded-full blur-3xl animate-blob" style={{
        animationDelay: '4s'
      }} />
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000,transparent)]" />
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content with staggered animations */}
          <div className="text-white space-y-6">
            <div className="inline-block animate-fade-in">
              <span className="px-5 py-2.5 bg-white/10 backdrop-blur-md rounded-full text-sm font-medium border border-white/20 shadow-lg hover:bg-white/15 transition-smooth inline-flex items-center gap-2">
                <Sparkles className="w-4 h-4 animate-pulse" />
                Welcome to my portfolio
              </span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight animate-fade-in" style={{
            animationDelay: '0.1s'
          }}>
              <span className="inline-block hover:scale-105 transition-smooth">Hardik</span>{" "}
              <span className="inline-block hover:scale-105 transition-smooth bg-clip-text text-transparent bg-gradient-to-r from-white via-secondary to-white bg-[length:200%_100%] animate-[gradient_3s_ease_infinite]">
                Parekh
              </span>
            </h1>
            
            <h2 className="text-2xl lg:text-3xl font-semibold text-white/90 animate-fade-in" style={{
            animationDelay: '0.2s'
          }}>Project Manager | QA Automation | Mobile Application Developer</h2>
            
            <p className="text-lg text-white/80 leading-relaxed max-w-xl animate-fade-in" style={{
            animationDelay: '0.3s'
          }}>
              Hello! I'm Hardik Parekh, currently pursuing my B.Tech in Computer Engineering. 
              I'm a passionate Project Manager enthusiast with a strong foundation in Scrum (PSM), 
              QA Automation, and Frontend & Mobile Application Developer.
            </p>

            {/* CTA Buttons with enhanced styling */}
            <div className="flex flex-wrap gap-4 pt-4 animate-fade-in" style={{
            animationDelay: '0.4s'
          }}>
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white shadow-lg hover:shadow-2xl hover:shadow-secondary/50 transition-all duration-300 hover:scale-105 group" onClick={() => document.getElementById('portfolio')?.scrollIntoView({
              behavior: 'smooth'
            })}>
                <span className="mr-2">View My Work</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-white/50" onClick={() => document.getElementById('contact')?.scrollIntoView({
              behavior: 'smooth'
            })}>
                Get In Touch
              </Button>
            </div>

            {/* Social Links with enhanced styling */}
            <div className="flex gap-4 pt-6 animate-fade-in" style={{
            animationDelay: '0.5s'
          }}>
              <a href="https://www.linkedin.com/in/hardik-parekh-16a2b521b/" target="_blank" rel="noopener noreferrer" className="p-4 bg-white/10 hover:bg-white/20 rounded-2xl backdrop-blur-md border border-white/20 transition-all duration-300 hover:scale-110 hover:shadow-lg group">
                <Linkedin className="w-6 h-6 text-white group-hover:rotate-12 transition-transform" />
              </a>
              <a href="https://github.com/hardik7426" target="_blank" rel="noopener noreferrer" className="p-4 bg-white/10 hover:bg-white/20 rounded-2xl backdrop-blur-md border border-white/20 transition-all duration-300 hover:scale-110 hover:shadow-lg group">
                <Github className="w-6 h-6 text-white group-hover:rotate-12 transition-transform" />
              </a>
            </div>
          </div>

          {/* Hero Image with enhanced effects */}
          <div className="relative flex justify-center animate-scale-in" style={{
          animationDelay: '0.2s'
        }}>
            <div className="relative w-[300px] h-[300px] lg:w-[500px] lg:h-[500px] rounded-full overflow-hidden shadow-2xl group border-8 border-white/20 backdrop-blur-sm bg-white/5">
              <img src={profilePicture} alt="Hardik Parekh - Project Manager & Developer" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="eager" onError={e => {
              console.error('Image failed to load:', profilePicture);
              e.currentTarget.style.display = 'none';
            }} />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
              
              {/* Glass morphism overlay on hover */}
              <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 backdrop-blur-0 group-hover:backdrop-blur-sm transition-all duration-500" />
            </div>
            
            {/* Enhanced floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-xl rounded-2xl p-6 shadow-2xl animate-float border border-white/20">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">Available for work</p>
                  <p className="text-xs text-muted-foreground">Open to opportunities</p>
                </div>
              </div>
            </div>

            {/* Floating decorative elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-secondary/20 rounded-2xl backdrop-blur-xl border border-white/20 rotate-12 animate-float" style={{
            animationDelay: '1s'
          }} />
            <div className="absolute top-1/2 -right-8 w-16 h-16 bg-accent/20 rounded-full backdrop-blur-xl border border-white/20 animate-float" style={{
            animationDelay: '2s'
          }} />
          </div>
        </div>
      </div>

      {/* Enhanced scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-white/60 font-medium">Scroll to explore</span>
        <div className="w-6 h-10 border-2 border-white/30 rounded-full p-1">
          <div className="w-1.5 h-3 bg-white/60 rounded-full mx-auto animate-[scroll_1.5s_ease-in-out_infinite]" />
        </div>
      </div>

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes scroll {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(12px); opacity: 0; }
        }
      `}</style>
    </section>;
};
export default Hero;