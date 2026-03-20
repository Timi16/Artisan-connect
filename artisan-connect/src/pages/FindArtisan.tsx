import { useState, useMemo } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArtisanCard from "@/components/ArtisanCard";
import ScrollReveal from "@/components/ScrollReveal";
import { artisans, categories } from "@/data/artisans";
import { useSearchParams } from "react-router-dom";

const FindArtisan = () => {
  const [searchParams] = useSearchParams();
  const initialSkill = searchParams.get("skill") || "";

  const [search, setSearch] = useState("");
  const [selectedSkill, setSelectedSkill] = useState(initialSkill);
  const [sortBy, setSortBy] = useState("rating");

  const filtered = useMemo(() => {
    let list = [...artisans];
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.skill.toLowerCase().includes(q) ||
          a.location.toLowerCase().includes(q)
      );
    }
    if (selectedSkill) {
      list = list.filter((a) => a.skill === selectedSkill);
    }
    if (sortBy === "rating") list.sort((a, b) => b.rating - a.rating);
    if (sortBy === "reviews") list.sort((a, b) => b.reviewCount - a.reviewCount);
    return list;
  }, [search, selectedSkill, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container py-8 sm:py-10 md:py-12">
        <ScrollReveal>
          <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-display text-foreground mb-2">
              Find the right artisan
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              Search by name, skill, or location. We'll help you find someone great.
            </p>
          </div>
        </ScrollReveal>

        {/* Search & Filters */}
        <ScrollReveal delay={1}>
          <div className="flex flex-col gap-3 mb-6 sm:mb-8">
            <div className="relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by name or location…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-card border border-border rounded-xl pl-11 pr-4 py-3 sm:py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 shadow-soft transition-shadow"
              />
            </div>
            <div className="flex gap-3">
              <select
                value={selectedSkill}
                onChange={(e) => setSelectedSkill(e.target.value)}
                className="flex-1 bg-card border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                <option value="">All Skills</option>
                {categories.map((c) => (
                  <option key={c.name} value={c.name}>{c.name}</option>
                ))}
              </select>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="flex-1 bg-card border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                <option value="rating">Highest Rated</option>
                <option value="reviews">Most Reviews</option>
              </select>
            </div>
          </div>
        </ScrollReveal>

        {/* Skill chips - horizontal scroll on mobile */}
        <ScrollReveal delay={2}>
          <div className="flex gap-2 mb-8 sm:mb-10 overflow-x-auto pb-2 -mx-1.5 px-1.5 scrollbar-hide">
            <button
              onClick={() => setSelectedSkill("")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0 ${
                !selectedSkill
                  ? "bg-primary text-primary-foreground shadow-warm"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              All
            </button>
            {categories.map((c) => (
              <button
                key={c.name}
                onClick={() => setSelectedSkill(selectedSkill === c.name ? "" : c.name)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0 ${
                  selectedSkill === c.name
                    ? "bg-primary text-primary-foreground shadow-warm"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {c.icon} {c.name}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Results */}
        {filtered.length === 0 ? (
          <ScrollReveal>
            <div className="text-center py-16 sm:py-20">
              <SlidersHorizontal size={36} className="mx-auto text-muted-foreground/30 mb-4" />
              <p className="text-muted-foreground text-sm">No artisans match your search. Try different filters?</p>
            </div>
          </ScrollReveal>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filtered.map((artisan, i) => (
              <ScrollReveal key={artisan.id} delay={Math.min(i + 1, 5)}>
                <ArtisanCard artisan={artisan} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default FindArtisan;
