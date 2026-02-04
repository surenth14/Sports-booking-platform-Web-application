import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Bot, Trophy, Shield, Clock, Star } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: MapPin,
      title: "Smart Discovery",
      description: "Find the perfect turf with real-time availability, filters for sport type, surface, amenities, and dynamic pricing.",
      gradient: "from-turf-green to-turf-green-light"
    },
    {
      icon: Bot,
      title: "AI Matchmaking",
      description: "Our AI analyzes skill levels, positions, and playing styles to create perfectly balanced teams for the best experience.",
      gradient: "from-energy-orange to-energy-orange-light"
    },
    {
      icon: Trophy,
      title: "Tournaments & Events",
      description: "Join knockout tournaments, leagues, and community events with automated scheduling and live leaderboards.",
      gradient: "from-turf-green-light to-primary-glow"
    },
    {
      icon: Shield,
      title: "Secure Payments",
      description: "Blockchain-backed escrow system ensures transparent, secure transactions with instant refunds and dispute resolution.",
      gradient: "from-energy-orange-light to-accent"
    },
    {
      icon: Clock,
      title: "Real-time Booking",
      description: "Zero double bookings with our distributed lock system. Hold slots for 8 minutes while you organize your team.",
      gradient: "from-primary to-turf-green"
    },
    {
      icon: Star,
      title: "Community Ratings",
      description: "Rate turfs, players, and organizers. Build your reputation and find the most reliable players in your area.",
      gradient: "from-accent to-energy-orange"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-background to-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">
            Why Choose
            <span className="bg-gradient-to-r from-turf-green to-energy-orange bg-clip-text text-transparent ml-3">
              Turfics?
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're revolutionizing sports booking with cutting-edge technology, AI-powered features, 
            and a community-first approach.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="p-8 hover:shadow-strong transition-all duration-300 hover:-translate-y-2 bg-gradient-card border-0 group"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button variant="hero" size="lg" className="text-lg px-8 py-4">
            Explore All Features
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Features;