import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Trophy, Users, MapPin, Clock, Zap } from "lucide-react";
import { useState, useEffect } from "react";

const LiveFeed = () => {
  const [activities, setActivities] = useState([
    {
      id: 1,
      type: "booking",
      user: "Arjun K.",
      action: "booked Elite Sports Arena",
      time: "2 min ago",
      icon: MapPin,
      color: "turf-green"
    },
    {
      id: 2,
      type: "match",
      user: "Team Warriors",
      action: "won against Team Fighters 4-2",
      time: "5 min ago",
      icon: Trophy,
      color: "energy-orange"
    },
    {
      id: 3,
      type: "team",
      user: "Neha S.",
      action: "formed a new team for tonight",
      time: "8 min ago",
      icon: Users,
      color: "turf-green"
    }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newActivity = {
        id: Date.now(),
        type: Math.random() > 0.5 ? "booking" : "match",
        user: ["Rahul M.", "Priya K.", "Team Legends", "Vikram S."][Math.floor(Math.random() * 4)],
        action: Math.random() > 0.5 
          ? "booked Premium Sports Complex" 
          : "scored the winning goal",
        time: "Just now",
        icon: Math.random() > 0.5 ? MapPin : Trophy,
        color: Math.random() > 0.5 ? "turf-green" : "energy-orange"
      };

      setActivities(prev => [newActivity, ...prev.slice(0, 4)]);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-3 h-3 bg-energy-orange rounded-full live-dot"></div>
            <h2 className="text-3xl md:text-4xl font-bold">
              Live Activity
            </h2>
          </div>
          <p className="text-xl text-muted-foreground">
            See what's happening in the Turfics community right now
          </p>
        </div>

        <div className="max-w-2xl mx-auto space-y-4">
          {activities.map((activity, index) => (
            <Card 
              key={activity.id} 
              className="p-4 transition-all duration-500 hover:scale-102 hover:shadow-medium animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full bg-${activity.color}/10 flex items-center justify-center`}>
                  <activity.icon className={`w-5 h-5 text-${activity.color}`} />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">{activity.user}</span>
                    <Badge variant="secondary" className="text-xs">
                      {activity.type}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground">{activity.action}</p>
                </div>
                
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  {activity.time}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-muted rounded-full text-sm">
            <Zap className="w-4 h-4 text-energy-orange" />
            <span>Updates every few seconds</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveFeed;