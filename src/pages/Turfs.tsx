import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import QuickStats from "@/components/QuickStats";
import Features from "@/components/Features";
import BookingPreview from "@/components/BookingPreview";
import LiveFeed from "@/components/LiveFeed";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <QuickStats />
      <Features />
      <BookingPreview />
      <LiveFeed />
      <Footer />
    </div>
  );
};

export default Index;
