import { Link } from "react-router-dom";
import { Star, ArrowRight, ChevronRight, Search, Users, Shield, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArtisanCard from "@/components/ArtisanCard";
import ScrollReveal from "@/components/ScrollReveal";
import { artisans, categories, testimonials } from "@/data/artisans";
import heroImage from "@/assets/hero-artisan.jpg";
import artisanTailor from "@/assets/artisan-tailor.jpg";
import artisanElectrician from "@/assets/artisan-electrician.jpg";

const Index = () => {
  const stats = [
    { value: "2,400+", label: "Artisans" },
    { value: "18,000+", label: "Jobs done" },
    { value: "4.8", label: "Avg rating" },
  ];

  const howItWorks = [
    {
      step: "01",
      icon: Search,
      title: "Search for what you need",
      description: "Tell us the skill you're looking for and your location. We'll show you the best matches nearby.",
    },
    {
      step: "02",
      icon: Users,
      title: "Pick someone you trust",
      description: "Browse profiles, read reviews from real customers, and compare prices. No pressure, take your time.",
    },
    {
      step: "03",
      icon: Zap,
      title: "Get the job done",
      description: "Request a service, agree on timing and price, and let a pro handle the rest. It's that simple.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* === HERO === */}
      <section className="relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 bg-pattern opacity-30" />
        
        <div className="container relative py-12 sm:py-16 md:py-24 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Text */}
            <div className="order-2 lg:order-1">
              <div className="animate-fade-up" style={{ animationDelay: "0ms" }}>
                <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-sage bg-sage-light px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-5 sm:mb-6">
                  <Shield size={14} />
                  Trusted by 2,000+ homes across Nigeria
                </span>
              </div>
              <h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-display leading-[1.08] text-foreground mb-4 sm:mb-6 animate-fade-up"
                style={{ animationDelay: "100ms", letterSpacing: "-0.02em" }}
              >
                Find Trusted Local{" "}
                <span className="text-gradient">Artisans</span>{" "}
                Near You
              </h1>
              <p
                className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-lg mb-6 sm:mb-8 animate-fade-up"
                style={{ animationDelay: "200ms" }}
              >
                No more guessing. Connect with vetted plumbers, tailors, electricians, and more — real people with real reviews from your community.
              </p>
              <div
                className="flex flex-col sm:flex-row gap-3 mb-8 sm:mb-10 animate-fade-up"
                style={{ animationDelay: "300ms" }}
              >
                <Link
                  to="/find"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl font-medium text-sm shadow-warm hover:shadow-lifted transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.97]"
                >
                  Find an Artisan
                  <ArrowRight size={16} />
                </Link>
                <Link
                  to="/become"
                  className="inline-flex items-center justify-center gap-2 bg-card text-foreground px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl font-medium text-sm shadow-soft hover:shadow-lifted transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.97] border border-border"
                >
                  Become an Artisan
                </Link>
              </div>
              {/* Stats */}
              <div
                className="flex gap-6 sm:gap-8 animate-fade-up"
                style={{ animationDelay: "400ms" }}
              >
                {stats.map((s, i) => (
                  <div key={i}>
                    <p className="text-xl sm:text-2xl font-display text-foreground tabular-nums">{s.value}</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero images collage */}
            <div className="order-1 lg:order-2 animate-fade-up" style={{ animationDelay: "200ms" }}>
              <div className="relative">
                {/* Main image */}
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-lifted glow-primary">
                  <img
                    src={heroImage}
                    alt="Nigerian carpenter working in his workshop"
                    className="w-full h-[280px] sm:h-[360px] lg:h-[460px] object-cover object-top"
                  />
                </div>
                {/* Floating card 1 */}
                <div className="hidden sm:block absolute -bottom-6 -left-4 lg:-left-8 bg-card rounded-xl p-3 shadow-lifted animate-float z-10" style={{ animationDelay: "0s" }}>
                  <div className="flex items-center gap-3">
                    <img src={artisanTailor} alt="Tailor" className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <p className="text-xs font-medium text-foreground">Amina B.</p>
                      <div className="flex items-center gap-1">
                        <Star size={10} fill="hsl(var(--amber))" className="text-amber" />
                        <span className="text-[10px] text-muted-foreground">4.9 · Tailoring</span>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Floating card 2 */}
                <div className="hidden sm:block absolute -top-4 -right-4 lg:-right-6 bg-card rounded-xl p-3 shadow-lifted animate-float z-10" style={{ animationDelay: "2s" }}>
                  <div className="flex items-center gap-3">
                    <img src={artisanElectrician} alt="Electrician" className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <p className="text-xs font-medium text-foreground">Emeka N.</p>
                      <div className="flex items-center gap-1">
                        <Star size={10} fill="hsl(var(--amber))" className="text-amber" />
                        <span className="text-[10px] text-muted-foreground">4.7 · Electrical</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === HOW IT WORKS === */}
      <section className="py-16 sm:py-20 md:py-24 bg-warm-cream/50">
        <div className="container">
          <ScrollReveal>
            <div className="text-center mb-10 sm:mb-14">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary mb-3 block">How it works</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-foreground mb-3">
                Three steps. That's it.
              </h2>
              <p className="text-muted-foreground max-w-md mx-auto text-sm sm:text-base">
                We made it simple because finding help shouldn't be stressful
              </p>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-3 gap-6 sm:gap-8">
            {howItWorks.map((item, i) => (
              <ScrollReveal key={i} delay={i + 1}>
                <div className="relative bg-card rounded-2xl p-6 sm:p-8 shadow-soft card-hover text-center sm:text-left">
                  <span className="text-4xl sm:text-5xl font-display text-border/60 absolute top-4 right-5">{item.step}</span>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 mx-auto sm:mx-0">
                    <item.icon size={22} className="text-primary" />
                  </div>
                  <h3 className="font-display text-lg text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* === CATEGORIES === */}
      <section className="py-16 sm:py-20 md:py-24">
        <div className="container">
          <ScrollReveal>
            <div className="text-center mb-10 sm:mb-14">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary mb-3 block">Services</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-foreground mb-3">
                What do you need done?
              </h2>
              <p className="text-muted-foreground max-w-md mx-auto text-sm sm:text-base">
                Browse by skill and find the right person for the job
              </p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {categories.map((cat, i) => (
              <ScrollReveal key={cat.name} delay={Math.min(i + 1, 5)}>
                <Link
                  to={`/find?skill=${cat.name}`}
                  className="group bg-card rounded-2xl p-4 sm:p-6 shadow-soft card-hover active:scale-[0.98] block"
                >
                  <span className="text-2xl sm:text-3xl mb-2 sm:mb-3 block">{cat.icon}</span>
                  <h3 className="font-display text-base sm:text-lg text-foreground mb-0.5 sm:mb-1">{cat.name}</h3>
                  <p className="text-[11px] sm:text-xs text-muted-foreground mb-2">{cat.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-primary">{cat.count} artisans</span>
                    <ChevronRight size={14} className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* === FEATURED ARTISANS === */}
      <section className="py-16 sm:py-20 md:py-24 bg-warm-cream/50">
        <div className="container">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-14 gap-2">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-primary mb-3 block">Top rated</span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-foreground mb-2">
                  Meet some of our artisans
                </h2>
                <p className="text-muted-foreground text-sm sm:text-base">
                  Skilled hands, honest work, real reviews
                </p>
              </div>
              <Link
                to="/find"
                className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline underline-offset-4 shrink-0"
              >
                View all <ChevronRight size={14} />
              </Link>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {artisans.slice(0, 3).map((artisan, i) => (
              <ScrollReveal key={artisan.id} delay={i + 1}>
                <ArtisanCard artisan={artisan} />
              </ScrollReveal>
            ))}
          </div>
          <div className="sm:hidden mt-8 text-center">
            <Link
              to="/find"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary"
            >
              View all artisans <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* === TESTIMONIALS === */}
      <section className="py-16 sm:py-20 md:py-24">
        <div className="container">
          <ScrollReveal>
            <div className="text-center mb-10 sm:mb-14">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary mb-3 block">Testimonials</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-foreground mb-3">
                What people are saying
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base">
                Real words from real customers — no edits
              </p>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i + 1}>
                <div className="bg-card rounded-2xl p-5 sm:p-6 shadow-soft card-hover h-full flex flex-col">
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} size={14} fill="hsl(var(--amber))" className="text-amber" />
                    ))}
                  </div>
                  <p className="text-sm text-foreground leading-relaxed mb-5 flex-1 italic">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-border"
                    />
                    <div>
                      <p className="text-sm font-medium text-foreground">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.location}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* === CTA === */}
      <section className="py-16 sm:py-20 md:py-24">
        <div className="container">
          <ScrollReveal>
            <div className="relative bg-primary rounded-2xl sm:rounded-3xl p-8 sm:p-12 md:p-16 text-center shadow-warm overflow-hidden">
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-amber/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-sage/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
              
              <div className="relative z-10">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-primary-foreground mb-3 sm:mb-4">
                  Got a skill? Start earning from it.
                </h2>
                <p className="text-primary-foreground/80 max-w-md mx-auto mb-6 sm:mb-8 text-sm sm:text-base">
                  Join hundreds of artisans already getting work through ArtisanConnect. No fees to sign up, no wahala.
                </p>
                <Link
                  to="/become"
                  className="inline-flex items-center gap-2 bg-card text-foreground px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl font-medium text-sm shadow-soft hover:shadow-lifted transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.97]"
                >
                  Join as an Artisan
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
