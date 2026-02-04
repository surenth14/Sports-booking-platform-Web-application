import { Button } from "@/components/ui/button";
import { MapPin, Users, Trophy, CreditCard, Play, Zap } from "lucide-react";
import heroTurf from "@/assets/hero-turf-modern.jpg";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MapComponent from "./Map";

const Hero = () => {
  const navigate = useNavigate();
  const [activeUsers, setActiveUsers] = useState(127);
  const [liveTurfs, setLiveTurfs] = useState(23);
  
  // Simulate live data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveUsers(prev => prev + Math.floor(Math.random() * 3) - 1);
      setLiveTurfs(prev => Math.max(15, prev + Math.floor(Math.random() * 3) - 1));
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
<div 
  className="absolute inset-0 bg-cover bg-center" 
  style={{ backgroundImage: `url(${heroTurf})` }}
>
  <div className="absolute inset-0 bg-black opacity-50"></div>
</div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Find Your Perfect
            <span className="block bg-gradient-to-r from-turf-green-light to-energy-orange bg-clip-text text-transparent">
              Sports Turf
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
            Book premium turfs instantly, form balanced teams with AI, and join tournaments. 
            The future of sports booking is here.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              variant="hero" 
              size="lg" 
              className="text-lg px-8 py-4 group turftown-button"
              onClick={() => navigate("/turfs")}
            >
              <MapPin className="w-5 h-5 mr-2 group-hover:animate-bounce transition-transform duration-300" />
              Find Turfs Near You
            </Button>
            <Button variant="turf" size="lg" className="text-lg px-8 py-4 group turftown-button">
              <Users className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
              Join a Team
            </Button>
          </div>

          {/* Live Activity Bar */}
          <div className="bg-black/20 backdrop-blur-sm rounded-2xl p-6 mb-16 border border-white/10 shadow-flow turftown-glow">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-energy-orange rounded-full live-dot"></div>
                  <span className="text-sm font-medium">Live Now</span>
                </div>
                <div className="text-sm">
                  <span className="font-bold text-turf-green-light turftown-float">{activeUsers}</span> players active
                </div>
                <div className="text-sm">
                  <span className="font-bold text-energy-orange turftown-float" style={{animationDelay: '1s'}}>{liveTurfs}</span> turfs available
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-white border-white/20 hover:bg-white/10 turftown-button">
                <Play className="w-4 h-4 mr-2" />
                Join Live Match
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            <div className="text-center interactive-card bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <div className="text-3xl md:text-4xl font-bold text-turf-green-light mb-2 turftown-glow">500+</div>
              <div className="text-gray-300">Premium Turfs</div>
            </div>
            <div className="text-center interactive-card bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <div className="text-3xl md:text-4xl font-bold text-energy-orange mb-2 turftown-glow">10K+</div>
              <div className="text-gray-300">Active Players</div>
            </div>
            <div className="text-center interactive-card bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <div className="text-3xl md:text-4xl font-bold text-turf-green-light mb-2 turftown-glow">50+</div>
              <div className="text-gray-300">Tournaments</div>
            </div>
            <div className="text-center interactive-card bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <div className="text-3xl md:text-4xl font-bold text-energy-orange mb-2 turftown-glow">99.9%</div>
              <div className="text-gray-300">Booking Success</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 turftown-float">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center turftown-glow">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
