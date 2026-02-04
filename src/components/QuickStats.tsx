import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Users, MapPin, Trophy, Clock, Star } from "lucide-react";
import { useState, useEffect } from "react";

const QuickStats = () => {
  const [stats, setStats] = useState({
    activePlayers: 1247,
    availableTurfs: 89,
    liveMatches: 23,
    completedToday: 156,
    avgRating: 4.8,
    responseTime: 1.2
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        activePlayers: prev.activePlayers + Math.floor(Math.random() * 5) - 2,
        availableTurfs: Math.max(50, prev.availableTurfs + Math.floor(Math.random() * 3) - 1),
        liveMatches: Math.max(10, prev.liveMatches + Math.floor(Math.random() * 3) - 1),
        completedToday: prev.completedToday + Math.floor(Math.random() * 2),
        responseTime: Math.max(0.8, prev.responseTime + (Math.random() * 0.2 - 0.1))
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const statItems = [
    {
      label: "Active Players",
      value: stats.activePlayers.toLocaleString(),
      icon: Users,
      color: "turf-green",
      trend: "+12%"
    },
    {
      label: "Available Turfs",
      value: stats.availableTurfs,
      icon: MapPin,
      color: "energy-orange",
      trend: "Live"
    },
    {
      label: "Live Matches",
      value: stats.liveMatches,
      icon: Trophy,
      color: "turf-green",
      trend: "Now"
    },
    {
      label: "Completed Today",
      value: stats.completedToday,
      icon: Star,
      color: "energy-orange",
      trend: "+8"
    },
    {
      label: "Avg Rating",
      value: stats.avgRating.toFixed(1),
      icon: Star,
      color: "turf-green",
      trend: "★★★★★"
    },
    {
      label: "Response Time",
      value: `${stats.responseTime.toFixed(1)}s`,
      icon: Clock,
      color: "energy-orange",
      trend: "Fast"
    }
  ];

  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {statItems.map((stat, index) => (
            <Card 
              key={index}
              className="p-4 text-center hover:scale-105 transition-all duration-300 bg-gradient-card border-0 shadow-soft hover:shadow-medium"
            >
              <div className={`w-8 h-8 mx-auto mb-2 rounded-full bg-${stat.color}/10 flex items-center justify-center`}>
                <stat.icon className={`w-4 h-4 text-${stat.color}`} />
              </div>
              
              <div className="text-2xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              
              <div className="text-xs text-muted-foreground mb-2">
                {stat.label}
              </div>
              
              <Badge 
                variant="secondary" 
                className={`text-xs bg-${stat.color}/10 text-${stat.color} border-${stat.color}/20`}
              >
                {stat.trend}
              </Badge>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickStats;