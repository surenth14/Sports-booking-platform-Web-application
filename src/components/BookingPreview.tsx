import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Users, Clock, Star, Wifi, Car, Lightbulb, Zap, Shield, Smartphone } from "lucide-react";
import { useState, useEffect } from "react";

const BookingPreview = () => {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [isBooking, setIsBooking] = useState(false);
  const [holdTimer, setHoldTimer] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (holdTimer > 0) {
      interval = setInterval(() => {
        setHoldTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [holdTimer]);

  const handleSlotSelect = (time: string) => {
    setSelectedSlot(time);
  };

  const handleHoldSlot = () => {
    if (selectedSlot) {
      setHoldTimer(480); // 8 minutes in seconds
      setIsBooking(true);
    }
  };

  const turfData = {
    name: "Elite Sports Arena",
    location: "Koramangala, Bangalore",
    rating: 4.8,
    reviews: 156,
    price: 2500,
    sport: "Football",
    surface: "Artificial Grass",
    amenities: ["Floodlights", "Parking", "WiFi", "Changing Rooms", "Refreshments"]
  };

  const timeSlots = [
    { time: "6:00 AM", price: 2000, available: true },
    { time: "7:00 AM", price: 2200, available: true },
    { time: "8:00 AM", price: 2500, available: false },
    { time: "9:00 AM", price: 2500, available: true },
    { time: "10:00 AM", price: 2800, available: true },
    { time: "11:00 AM", price: 3000, available: true }
  ];

  const amenityIcons = {
    "Floodlights": Lightbulb,
    "Parking": Car,
    "WiFi": Wifi,
    "Changing Rooms": Users,
    "Refreshments": Clock
  };

  return (
    <section className="py-20 bg-gradient-to-br from-muted to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">
            Book in
            <span className="bg-gradient-to-r from-energy-orange to-turf-green bg-clip-text text-transparent ml-3">
              3 Simple Steps
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience our seamless booking flow with real-time availability and instant confirmation.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Turf Card */}
          <Card className="p-8 mb-8 shadow-strong bg-gradient-card border-0">
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="lg:w-1/2">
                <div className="bg-gradient-hero rounded-2xl h-48 mb-6 flex items-center justify-center">
                  <div className="text-white text-center">
                    <div className="text-4xl mb-2">⚽</div>
                    <div className="text-lg font-semibold">Premium Football Turf</div>
                  </div>
                </div>
              </div>
              
              <div className="lg:w-1/2">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">{turfData.name}</h3>
                    <div className="flex items-center text-muted-foreground mb-2">
                      <MapPin className="w-4 h-4 mr-2" />
                      {turfData.location}
                    </div>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-energy-orange mr-1" />
                      <span className="font-semibold text-foreground">{turfData.rating}</span>
                      <span className="text-muted-foreground ml-1">({turfData.reviews} reviews)</span>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-turf-green text-white">
                    {turfData.sport}
                  </Badge>
                </div>

                <div className="mb-6">
                  <div className="text-sm text-muted-foreground mb-2">Surface: {turfData.surface}</div>
                  <div className="flex flex-wrap gap-2">
                    {turfData.amenities.slice(0, 3).map((amenity, index) => {
                      const IconComponent = amenityIcons[amenity as keyof typeof amenityIcons] || Clock;
                      return (
                        <div key={index} className="flex items-center bg-muted rounded-full px-3 py-1 text-sm">
                          <IconComponent className="w-3 h-3 mr-1" />
                          {amenity}
                        </div>
                      );
                    })}
                    <div className="flex items-center bg-muted rounded-full px-3 py-1 text-sm">
                      +{turfData.amenities.length - 3} more
                    </div>
                  </div>
                </div>

                <div className="text-3xl font-bold text-foreground">
                  ₹{turfData.price}
                  <span className="text-base text-muted-foreground font-normal">/hour</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Time Slots */}
          <Card className="p-8 mb-8 shadow-strong bg-gradient-card border-0">
            <h4 className="text-xl font-bold text-foreground mb-6">Available Time Slots</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {timeSlots.map((slot, index) => (
                <Button
                  key={index}
                  variant={selectedSlot === slot.time ? "default" : slot.available ? "outline" : "ghost"}
                  disabled={!slot.available}
                  onClick={() => handleSlotSelect(slot.time)}
                  className={`p-4 h-auto flex flex-col relative overflow-hidden transition-all duration-300 ${
                    selectedSlot === slot.time
                      ? "bg-turf-green text-white border-turf-green scale-105 shadow-glow"
                      : slot.available 
                        ? "hover:bg-turf-green hover:text-white hover:border-turf-green hover:scale-105" 
                        : "opacity-50 cursor-not-allowed"
                  }`}
                >
                  {slot.available && selectedSlot !== slot.time && (
                    <div className="absolute inset-0 shimmer opacity-0 hover:opacity-100"></div>
                  )}
                  <div className="font-semibold">{slot.time}</div>
                  <div className="text-sm">₹{slot.price}</div>
                  {!slot.available && <div className="text-xs text-destructive">Booked</div>}
                  {selectedSlot === slot.time && (
                    <div className="absolute top-1 right-1">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  )}
                </Button>
              ))}
            </div>
            
            {selectedSlot && (
              <div className="mt-6 p-4 bg-turf-green/10 rounded-lg border border-turf-green/20 animate-fade-in">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-turf-green" />
                    <span className="font-medium">Selected: {selectedSlot}</span>
                  </div>
                  {holdTimer > 0 && (
                    <div className="flex items-center gap-2 text-sm text-energy-orange">
                      <Clock className="w-4 h-4" />
                      <span>Hold expires in {Math.floor(holdTimer / 60)}:{(holdTimer % 60).toString().padStart(2, '0')}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </Card>

          {/* Booking Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="turf" 
              size="lg" 
              className="text-lg px-8 py-4 group"
              disabled={!selectedSlot || holdTimer > 0}
              onClick={handleHoldSlot}
            >
              <Clock className="w-5 h-5 mr-2 group-hover:animate-spin" />
              {holdTimer > 0 ? `Holding (${Math.floor(holdTimer / 60)}:${(holdTimer % 60).toString().padStart(2, '0')})` : 'Hold Slot (8 min)'}
            </Button>
            <Button variant="hero" size="lg" className="text-lg px-8 py-4 group">
              <Users className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Find Teammates
            </Button>
          </div>

          {/* Security & Trust Indicators */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-card to-muted/50 rounded-xl">
              <Shield className="w-8 h-8 mx-auto mb-3 text-turf-green" />
              <h4 className="font-semibold mb-2">Secure Payments</h4>
              <p className="text-sm text-muted-foreground">256-bit encryption & blockchain escrow</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-card to-muted/50 rounded-xl">
              <Zap className="w-8 h-8 mx-auto mb-3 text-energy-orange" />
              <h4 className="font-semibold mb-2">Instant Booking</h4>
              <p className="text-sm text-muted-foreground">Real-time availability & zero double bookings</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-card to-muted/50 rounded-xl">
              <Smartphone className="w-8 h-8 mx-auto mb-3 text-turf-green" />
              <h4 className="font-semibold mb-2">Smart Matching</h4>
              <p className="text-sm text-muted-foreground">AI-powered team formation & skill balancing</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingPreview;