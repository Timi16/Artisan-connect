import { useParams, Link } from "react-router-dom";
import { Star, MapPin, Clock, ArrowLeft, CheckCircle2, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { artisans } from "@/data/artisans";
import { toast } from "sonner";

const ArtisanProfile = () => {
  const { id } = useParams();
  const artisan = artisans.find((a) => a.id === id);

  if (!artisan) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container py-20 text-center">
          <p className="text-muted-foreground">Artisan not found.</p>
          <Link to="/find" className="text-primary text-sm mt-4 inline-block hover:underline">
            ← Back to search
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const handleHire = () => {
    toast.success(`Request sent to ${artisan.name}!`, {
      description: "They'll get back to you shortly.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container py-6 sm:py-8 md:py-12 max-w-4xl">
        <ScrollReveal>
          <Link to="/find" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6 sm:mb-8">
            <ArrowLeft size={14} />
            Back to artisans
          </Link>
        </ScrollReveal>

        {/* Profile Header */}
        <ScrollReveal>
          <div className="bg-card rounded-2xl sm:rounded-3xl shadow-soft overflow-hidden mb-6 sm:mb-8">
            {/* Mobile: stacked, Desktop: side by side */}
            <div className="flex flex-col md:flex-row">
              <div className="md:w-72 lg:w-80 shrink-0">
                <img
                  src={artisan.image}
                  alt={artisan.name}
                  className="w-full h-56 sm:h-64 md:h-full object-cover"
                />
              </div>
              <div className="p-5 sm:p-6 md:p-8 flex flex-col justify-center">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-display text-foreground mb-1">{artisan.name}</h1>
                <p className="text-primary font-medium text-sm sm:text-base mb-3">{artisan.skill}</p>
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-5">
                  <span className="flex items-center gap-1">
                    <Star size={14} fill="hsl(var(--amber))" className="text-amber" />
                    <span className="font-medium text-foreground tabular-nums">{artisan.rating}</span>
                    <span>({artisan.reviewCount})</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />
                    {artisan.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {artisan.experience}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5 sm:mb-6">{artisan.bio}</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleHire}
                    className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 sm:py-3.5 rounded-xl font-medium text-sm shadow-warm hover:shadow-lifted transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.97]"
                  >
                    Request Service
                    <ArrowRight size={16} />
                  </button>
                  <span className="flex items-center justify-center text-sm text-muted-foreground bg-muted px-4 py-3 rounded-xl">
                    {artisan.priceRange}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Services */}
        <ScrollReveal>
          <div className="bg-card rounded-2xl shadow-soft p-5 sm:p-6 md:p-8 mb-6 sm:mb-8">
            <h2 className="text-lg sm:text-xl font-display text-foreground mb-4">Services Offered</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              {artisan.services.map((service) => (
                <div key={service} className="flex items-center gap-2.5 text-sm text-foreground bg-sage-light/50 rounded-xl px-4 py-2.5">
                  <CheckCircle2 size={16} className="text-sage shrink-0" />
                  {service}
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Reviews */}
        <ScrollReveal>
          <div className="bg-card rounded-2xl shadow-soft p-5 sm:p-6 md:p-8">
            <h2 className="text-lg sm:text-xl font-display text-foreground mb-5 sm:mb-6">
              Reviews ({artisan.reviewCount})
            </h2>
            <div className="space-y-5 sm:space-y-6">
              {artisan.reviews.map((review, i) => (
                <div key={i} className={i < artisan.reviews.length - 1 ? "pb-5 sm:pb-6 border-b border-border" : ""}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium text-primary">
                        {review.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <span className="text-sm font-medium text-foreground">{review.name}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{review.date}</span>
                  </div>
                  <div className="flex gap-0.5 mb-2 ml-[42px]">
                    {Array.from({ length: review.rating }).map((_, j) => (
                      <Star key={j} size={12} fill="hsl(var(--amber))" className="text-amber" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed ml-[42px]">{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>

      <Footer />
    </div>
  );
};

export default ArtisanProfile;
