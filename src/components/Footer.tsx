import { Github, Linkedin, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-hero text-white py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-center space-y-6">
          <div className="flex gap-4">
            <a 
              href="https://www.linkedin.com/in/hardik-parekh-16a2b521b/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm border border-white/20 transition-smooth"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href="https://github.com/hardik7426" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm border border-white/20 transition-smooth"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>

          <p className="text-white/80 text-center">
            © 2025 Hardik Parekh. All rights reserved.
          </p>

          <Button
            onClick={scrollToTop}
            size="icon"
            className="bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm border border-white/20"
          >
            <ArrowUp className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
