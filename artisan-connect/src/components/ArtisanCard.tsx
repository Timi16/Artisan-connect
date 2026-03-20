import { Link } from "react-router-dom";
import { Star, MapPin } from "lucide-react";
import type { Artisan } from "@/data/artisans";

const ArtisanCard = ({ artisan }: { artisan: Artisan }) => (
  <Link
    to={`/artisan/${artisan.id}`}
    className="group bg-card rounded-2xl overflow-hidden shadow-soft card-hover active:scale-[0.98] block"
  >
    <div className="aspect-[4/3] overflow-hidden relative">
      <img
        src={artisan.image}
        alt={artisan.name}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        loading="lazy"
      />
      {/* Overlay badge */}
      <div className="absolute top-3 left-3">
        <span className="bg-card/90 backdrop-blur-sm text-xs font-medium text-foreground px-2.5 py-1 rounded-full shadow-sm">
          {artisan.skill}
        </span>
      </div>
      <div className="absolute top-3 right-3">
        <span className="bg-amber/90 backdrop-blur-sm text-xs font-semibold text-foreground px-2 py-1 rounded-full flex items-center gap-1 shadow-sm">
          <Star size={10} fill="currentColor" /> {artisan.rating}
        </span>
      </div>
    </div>
    <div className="p-4 sm:p-5">
      <h3 className="font-display text-base sm:text-lg text-foreground mb-0.5">{artisan.name}</h3>
      <div className="flex items-center gap-1 text-muted-foreground text-xs mb-3">
        <MapPin size={11} />
        <span>{artisan.location}</span>
        <span className="text-border mx-1">·</span>
        <span>{artisan.reviewCount} reviews</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium text-sage bg-sage-light px-2.5 py-1 rounded-full">
          {artisan.experience} exp
        </span>
        <span className="text-sm font-semibold text-foreground">{artisan.priceRange}</span>
      </div>
    </div>
  </Link>
);

export default ArtisanCard;
