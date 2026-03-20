import { useState } from "react";
import { ArrowRight, CheckCircle2, Users, Star, Shield } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { categories } from "@/data/artisans";
import { toast } from "sonner";
import { Link } from "react-router-dom";

const BecomeArtisan = () => {
  const [formData, setFormData] = useState({
    name: "",
    skill: "",
    location: "",
    experience: "",
    phone: "",
    about: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.skill || !formData.location) {
      toast.error("Please fill in the required fields");
      return;
    }
    setSubmitted(true);
    toast.success("Application submitted! We'll be in touch soon.");
  };

  const benefits = [
    { icon: Users, text: "Get found by customers in your area" },
    { icon: Star, text: "Build your reputation with real reviews" },
    { icon: Shield, text: "Set your own prices and schedule" },
    { icon: CheckCircle2, text: "No signup fees — completely free" },
  ];

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container py-16 sm:py-20 max-w-lg text-center">
          <ScrollReveal>
            <div className="w-16 h-16 rounded-2xl bg-sage-light flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={32} className="text-sage" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display text-foreground mb-4">You're in, {formData.name}!</h1>
            <p className="text-muted-foreground leading-relaxed mb-8 text-sm sm:text-base">
              We've received your application. Our team will review it and get back to you within 24–48 hours. Start thinking about what services you want to highlight!
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium text-sm shadow-warm hover:shadow-lifted transition-all active:scale-[0.97]"
            >
              Back to Home
            </Link>
          </ScrollReveal>
        </div>
        <Footer />
      </div>
    );
  }

  const inputClass = "w-full bg-background border border-border rounded-xl px-4 py-3 sm:py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-shadow";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container py-10 sm:py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 max-w-5xl mx-auto">
          {/* Left: Benefits */}
          <div>
            <ScrollReveal>
              <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-primary bg-terracotta-light px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-5 sm:mb-6">
                <Users size={14} />
                Join 800+ artisans
              </span>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-display text-foreground mb-4 leading-tight">
                Start earning from your craft
              </h1>
              <p className="text-muted-foreground leading-relaxed mb-8 text-sm sm:text-base">
                You're good at what you do — let people find you. Sign up takes 2 minutes and it's completely free. No hidden charges, no wahala.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={1}>
              <div className="space-y-4">
                {benefits.map((b) => (
                  <div key={b.text} className="flex items-start gap-3 bg-card rounded-xl p-4 shadow-soft">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <b.icon size={16} className="text-primary" />
                    </div>
                    <span className="text-sm text-foreground pt-1.5">{b.text}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Form */}
          <ScrollReveal delay={2}>
            <form
              onSubmit={handleSubmit}
              className="bg-card rounded-2xl sm:rounded-3xl shadow-soft p-5 sm:p-6 md:p-8"
            >
              <h2 className="text-lg sm:text-xl font-display text-foreground mb-5 sm:mb-6">Let's get you started</h2>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">
                    Your name <span className="text-primary">*</span>
                  </label>
                  <input type="text" placeholder="e.g. Chidi Okafor" value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={inputClass} />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">
                    What's your skill? <span className="text-primary">*</span>
                  </label>
                  <select value={formData.skill}
                    onChange={(e) => setFormData({ ...formData, skill: e.target.value })} className={inputClass}>
                    <option value="">Pick your main skill</option>
                    {categories.map((c) => (
                      <option key={c.name} value={c.name}>{c.icon} {c.name}</option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">
                    Location <span className="text-primary">*</span>
                  </label>
                  <input type="text" placeholder="e.g. Ikeja, Lagos" value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })} className={inputClass} />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Experience</label>
                    <input type="text" placeholder="e.g. 5 years" value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Phone</label>
                    <input type="tel" placeholder="0801 234 5678" value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className={inputClass} />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Tell us about yourself</label>
                  <textarea placeholder="What kind of work do you do? What makes you stand out?" value={formData.about}
                    onChange={(e) => setFormData({ ...formData, about: e.target.value })} rows={3}
                    className={`${inputClass} resize-none`} />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-6 inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-xl font-medium text-sm shadow-warm hover:shadow-lifted transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.97]"
              >
                Submit Application
                <ArrowRight size={16} />
              </button>
              <p className="text-xs text-muted-foreground text-center mt-4">
                No fees, no hidden charges. Just good work connecting to good people.
              </p>
            </form>
          </ScrollReveal>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BecomeArtisan;
