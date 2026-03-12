import { Button } from "./ui/button";
import { ArrowLeft } from "lucide-react";
import heroImage from "@/assets/discord-hero.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 hero-gradient opacity-90" />
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Content */}
      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center text-primary-foreground">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="block">متجر</span>
            <span className="block bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
              Wicks Store
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 leading-relaxed">
            نيترو، بوستات، بوتات، حسابات وكل ما تحتاجه لـ Discord
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="hero" 
              size="lg" 
              className="text-lg px-8 py-4"
              onClick={() => window.open('https://discord.gg/qDGAt3GSqr', '_blank')}
            >
              انضم للسيرفر
              <ArrowLeft className="h-5 w-5 mr-2" />
            </Button>
            
            <Button variant="outline" size="lg" className="text-lg px-8 py-4 border-white/30 text-white hover:bg-white/10">
              استكشف الخدمات
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background/50 to-transparent" />
    </section>
  );
};

export default HeroSection;