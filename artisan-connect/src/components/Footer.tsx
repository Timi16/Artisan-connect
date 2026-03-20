import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

const Footer = () => (
  <footer className="bg-earth-dark text-warm-cream">
    <div className="container py-12 sm:py-16">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-8 sm:gap-12">
        <div className="col-span-2 md:col-span-1">
          <h3 className="font-display text-lg sm:text-xl mb-3">
            Artisan<span className="text-gradient">Connect</span>
          </h3>
          <p className="text-warm-sand/60 text-xs sm:text-sm leading-relaxed max-w-xs">
            Connecting skilled artisans with people who need their expertise. Built for real communities, real people.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-xs uppercase tracking-wider mb-3 sm:mb-4 text-warm-sand/40">Quick Links</h4>
          <div className="flex flex-col gap-2">
            <Link to="/" className="text-xs sm:text-sm text-warm-sand/60 hover:text-primary transition-colors">Home</Link>
            <Link to="/find" className="text-xs sm:text-sm text-warm-sand/60 hover:text-primary transition-colors">Find an Artisan</Link>
            <Link to="/become" className="text-xs sm:text-sm text-warm-sand/60 hover:text-primary transition-colors">Become an Artisan</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-xs uppercase tracking-wider mb-3 sm:mb-4 text-warm-sand/40">Get in Touch</h4>
          <div className="flex flex-col gap-2 text-xs sm:text-sm text-warm-sand/60">
            <span>hello@artisanconnect.ng</span>
            <span>+234 801 234 5678</span>
            <span>Lagos, Nigeria</span>
          </div>
        </div>
      </div>
      <div className="border-t border-warm-sand/10 mt-10 sm:mt-12 pt-6 sm:pt-8 text-center">
        <p className="text-[11px] sm:text-xs text-warm-sand/30 flex items-center justify-center gap-1">
          © 2026 ArtisanConnect. Made with <Heart size={10} className="text-primary" /> for skilled hands everywhere.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
