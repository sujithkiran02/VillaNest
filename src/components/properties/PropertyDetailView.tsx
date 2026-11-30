import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Share2,
  Heart,
  CheckCircle2,
  MapPin,
  ExternalLink
} from 'lucide-react';
import { PROPERTIES_DATA } from '../../data/propertiesData';
import { Button } from '../ui/Button';

interface PropertyDetailViewProps {
  propertySlug: string;
  onBack: () => void;
  onSelectProperty: (slug: string) => void;
  onOpenBooking: () => void;
  onOpenValuation: () => void;
  onNavigateHome: () => void;
}

export const PropertyDetailView: React.FC<PropertyDetailViewProps> = ({
  propertySlug,
  onBack,
  onSelectProperty,
  onOpenBooking,
  onNavigateHome
}) => {
  const property =
    PROPERTIES_DATA.find((p) => p.slug === propertySlug) || PROPERTIES_DATA[0];

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    message: ''
  });
  const [isFavorite, setIsFavorite] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Similar properties (exclude current)
  const similarProperties = PROPERTIES_DATA.filter((p) => p.id !== property.id).slice(0, 3);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', phone: '', date: '', message: '' });
    }, 5000);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  return (
    <div className="bg-brand-light min-h-screen">
      {/* Top Breadcrumb & Action Bar */}
      <div className="pt-28 pb-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex items-center justify-between text-xs sm:text-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-brand-dark/80 hover:text-brand-orange font-medium transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all properties</span>
          </button>
          <span className="text-brand-muted hidden sm:inline">|</span>
          <nav className="hidden sm:flex items-center space-x-1.5 text-brand-muted">
            <button onClick={onNavigateHome} className="hover:text-brand-dark cursor-pointer">
              Home
            </button>
            <span>/</span>
            <button onClick={onBack} className="hover:text-brand-dark cursor-pointer">
              Properties
            </button>
            <span>/</span>
            <span className="text-brand-dark font-medium truncate max-w-[200px]">
              {property.title}
            </span>
          </nav>
        </div>

        {/* Share & Favorite Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-brand-border text-brand-dark/80 hover:border-brand-dark text-xs transition-colors cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copiedLink ? 'Link Copied!' : 'Share'}</span>
          </button>

          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className={`w-8 h-8 rounded-full border border-brand-border flex items-center justify-center transition-colors cursor-pointer ${isFavorite ? 'bg-brand-orange/10 border-brand-orange text-brand-orange' : 'bg-white hover:border-brand-dark text-brand-dark'
              }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-brand-orange' : ''}`} />
          </button>
        </div>
      </div>

      {/* Property Hero Section matching Video Frame 07 */}
      <div className="relative bg-brand-dark text-white pt-10 pb-14 px-4 sm:px-6 lg:px-8 mt-2 overflow-hidden">
        {/* Subtle background image blur */}
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover blur-2xl scale-110"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Title & Key Metrics */}
          <div className="lg:col-span-7 space-y-4">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-white flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
                <span>{property.status}</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-medium text-white/90">
                {property.type}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-medium text-white/90">
                {property.neighborhood}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-white leading-tight">
              {property.title}
            </h1>

            {/* Address */}
            <div className="flex items-center gap-2 text-white/80 text-sm sm:text-base">
              <MapPin className="w-4 h-4 text-brand-orange shrink-0" />
              <span>{property.address}</span>
            </div>

            {/* 4 Frosted Glass Metric Boxes */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
                <div className="font-serif text-2xl font-bold text-white">{property.bedrooms}</div>
                <div className="text-[11px] text-white/70 uppercase tracking-wider font-medium">Bedrooms</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
                <div className="font-serif text-2xl font-bold text-white">{property.bathrooms}</div>
                <div className="text-[11px] text-white/70 uppercase tracking-wider font-medium">Bathrooms</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
                <div className="font-serif text-2xl font-bold text-white">{property.sqft.toLocaleString()}</div>
                <div className="text-[11px] text-white/70 uppercase tracking-wider font-medium">Sq ft</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
                <div className="font-serif text-2xl font-bold text-white">{property.lotSize}</div>
                <div className="text-[11px] text-white/70 uppercase tracking-wider font-medium">Lot size</div>
              </div>
            </div>
          </div>

          {/* Right Floating Pricing & Contact Card (Frame 07) */}
          <div className="lg:col-span-5 flex justify-end">
            <div className="w-full max-w-md rounded-3xl bg-white text-brand-dark p-6 sm:p-7 shadow-2xl">
              <div className="flex items-baseline justify-between border-b border-brand-border/60 pb-4">
                <div>
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-brand-dark">
                    {property.price}
                  </div>
                  <div className="text-xs text-brand-muted mt-1 font-medium">
                    {property.status === 'For Rent'
                      ? 'Furnished · 6 to 12 month lease'
                      : 'Fee simple title · Move-in ready'}
                  </div>
                </div>
              </div>

              {/* Agent Pill */}
              <div className="flex items-center gap-3.5 py-4 border-b border-brand-border/60">
                <img
                  src={property.agent.image}
                  alt={property.agent.name}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80';
                  }}
                  className="w-12 h-12 rounded-full object-cover border border-brand-border"
                />
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-brand-muted font-bold">
                    Listing agent
                  </div>
                  <div className="font-serif font-bold text-lg text-brand-dark leading-tight">
                    {property.agent.name}
                  </div>
                  <div className="text-xs text-brand-muted">{property.agent.phone}</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-5">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={onOpenBooking}
                  className="w-full !bg-brand-orange hover:!bg-brand-orange-hover text-white flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-brand-orange/20"
                >
                  <span>BOOK A VIEWING</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>

                <a
                  href={`tel:${property.agent.phone}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-brand-dark hover:bg-brand-dark/90 text-white text-sm font-semibold tracking-wide transition-colors cursor-pointer"
                >
                  <span>ASK THE AGENT</span>
                  <span className="w-6 h-6 rounded-full bg-brand-orange flex items-center justify-center text-white">
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Image Gallery Row (Frame 07 & Frame 08) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {property.gallery.slice(0, 3).map((img, i) => (
            <div
              key={i}
              className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-brand-sand shadow-lg border-2 border-white group"
            >
              <img
                src={img}
                alt={`${property.title} view ${i + 1}`}
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80';
                }}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Quick Specs Bar (Frame 09) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 p-4 rounded-2xl bg-white border border-brand-border/60 text-center shadow-sm">
          <div className="p-2">
            <div className="font-serif text-xl sm:text-2xl font-bold text-brand-dark">
              {property.bedrooms}
            </div>
            <div className="text-[11px] text-brand-muted font-medium">Bedrooms</div>
          </div>
          <div className="p-2 border-l border-brand-border/60">
            <div className="font-serif text-xl sm:text-2xl font-bold text-brand-dark">
              {property.bathrooms}
            </div>
            <div className="text-[11px] text-brand-muted font-medium">Bathrooms</div>
          </div>
          <div className="p-2 border-l border-brand-border/60">
            <div className="font-serif text-xl sm:text-2xl font-bold text-brand-dark">
              {property.sqft.toLocaleString()}
            </div>
            <div className="text-[11px] text-brand-muted font-medium">Sq ft</div>
          </div>
          <div className="p-2 sm:border-l border-brand-border/60">
            <div className="font-serif text-xl sm:text-2xl font-bold text-brand-dark">
              {property.lotSize}
            </div>
            <div className="text-[11px] text-brand-muted font-medium">Lot size</div>
          </div>
          <div className="p-2 border-l border-brand-border/60">
            <div className="font-serif text-xl sm:text-2xl font-bold text-brand-dark">
              {property.yearBuilt}
            </div>
            <div className="text-[11px] text-brand-muted font-medium">Year built</div>
          </div>
          <div className="p-2 border-l border-brand-border/60">
            <div className="font-serif text-xl sm:text-2xl font-bold text-brand-dark">
              {property.garage}
            </div>
            <div className="text-[11px] text-brand-muted font-medium">Garage</div>
          </div>
        </div>
      </div>

      {/* Main Content Layout: Two Columns (Frame 09) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Details, Highlights, Table */}
        <div className="lg:col-span-7 space-y-12">
          {/* About this home */}
          <div className="space-y-4">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-brand-dark">
              About this home
            </h2>
            <div className="space-y-4 text-brand-muted text-base leading-relaxed font-light">
              {property.description.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          {/* 4 Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {property.highlights.map((h) => (
              <div
                key={h.num}
                className="p-5 rounded-3xl bg-white border border-brand-border/60 shadow-sm space-y-2"
              >
                <div className="text-xs font-bold text-brand-orange tracking-wider">{h.num}</div>
                <h4 className="font-serif font-bold text-lg text-brand-dark">{h.title}</h4>
                <p className="text-xs text-brand-muted leading-relaxed font-light">{h.desc}</p>
              </div>
            ))}
          </div>

          {/* Property Details Specs Table (Frame 09) */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-normal text-brand-dark">Property details</h3>

            <div className="rounded-3xl bg-white border border-brand-border/60 overflow-hidden shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-brand-border/60 text-xs">
                {/* Column 1 */}
                <div className="divide-y divide-brand-border/60">
                  <div className="flex justify-between p-3.5">
                    <span className="text-brand-muted">Property type</span>
                    <span className="font-medium text-brand-dark">{property.type}</span>
                  </div>
                  <div className="flex justify-between p-3.5">
                    <span className="text-brand-muted">Status</span>
                    <span className="font-medium text-brand-dark">{property.status}</span>
                  </div>
                  <div className="flex justify-between p-3.5">
                    <span className="text-brand-muted">Year built</span>
                    <span className="font-medium text-brand-dark">{property.yearBuilt}</span>
                  </div>
                  <div className="flex justify-between p-3.5">
                    <span className="text-brand-muted">Lot size</span>
                    <span className="font-medium text-brand-dark">{property.lotSize}</span>
                  </div>
                  <div className="flex justify-between p-3.5">
                    <span className="text-brand-muted">Interior</span>
                    <span className="font-medium text-brand-dark">
                      {property.sqft.toLocaleString()} sq ft
                    </span>
                  </div>
                  <div className="flex justify-between p-3.5">
                    <span className="text-brand-muted">Bedrooms</span>
                    <span className="font-medium text-brand-dark">{property.bedrooms}</span>
                  </div>
                </div>

                {/* Column 2 */}
                <div className="divide-y divide-brand-border/60">
                  <div className="flex justify-between p-3.5">
                    <span className="text-brand-muted">Bathrooms</span>
                    <span className="font-medium text-brand-dark">{property.bathrooms}</span>
                  </div>
                  <div className="flex justify-between p-3.5">
                    <span className="text-brand-muted">Garage</span>
                    <span className="font-medium text-brand-dark">{property.garage}</span>
                  </div>
                  <div className="flex justify-between p-3.5">
                    <span className="text-brand-muted">HOA dues</span>
                    <span className="font-medium text-brand-dark">{property.hoaDues}</span>
                  </div>
                  <div className="flex justify-between p-3.5">
                    <span className="text-brand-muted">Property tax</span>
                    <span className="font-medium text-brand-dark">{property.propertyTax}</span>
                  </div>
                  <div className="flex justify-between p-3.5">
                    <span className="text-brand-muted">School district</span>
                    <span className="font-medium text-brand-dark">{property.schoolDistrict}</span>
                  </div>
                  <div className="flex justify-between p-3.5">
                    <span className="text-brand-muted">Listing ID</span>
                    <span className="font-medium text-brand-dark">{property.listingId}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Viewing Request Form (Frame 09) */}
        <div className="lg:col-span-5 sticky top-28">
          <div className="rounded-3xl bg-brand-sand/50 border border-brand-border/70 p-6 sm:p-7 shadow-lg">
            {/* Agent Header */}
            <div className="flex items-center gap-3.5 mb-5 pb-5 border-b border-brand-border/60">
              <img
                src={property.agent.image}
                alt={property.agent.name}
                className="w-12 h-12 rounded-full object-cover border border-brand-border"
              />
              <div>
                <h4 className="font-serif font-bold text-lg text-brand-dark leading-tight">
                  {property.agent.name}
                </h4>
                <div className="text-xs text-brand-muted">{property.agent.role}</div>
              </div>
            </div>

            <h3 className="font-serif text-2xl font-normal text-brand-dark mb-4">
              Request a private viewing
            </h3>

            {formSubmitted ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-brand-orange mx-auto" />
                <h4 className="font-serif text-xl font-bold text-brand-dark">Viewing Requested!</h4>
                <p className="text-xs text-brand-muted">
                  {property.agent.name} will call or email you within two hours to confirm your private appointment.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-brand-dark/80 block mb-1.5">
                    FULL NAME
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Anderson"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white rounded-xl border border-brand-border px-3.5 py-2.5 text-xs text-brand-dark placeholder:text-brand-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-orange"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-brand-dark/80 block mb-1.5">
                    EMAIL
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white rounded-xl border border-brand-border px-3.5 py-2.5 text-xs text-brand-dark placeholder:text-brand-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-orange"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-brand-dark/80 block mb-1.5">
                    PHONE
                  </label>
                  <input
                    type="tel"
                    placeholder="(512) 555-0100"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white rounded-xl border border-brand-border px-3.5 py-2.5 text-xs text-brand-dark placeholder:text-brand-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-orange"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-brand-dark/80 block mb-1.5">
                    PREFERRED DATE
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Tomorrow afternoon, 2:00 PM"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-white rounded-xl border border-brand-border px-3.5 py-2.5 text-xs text-brand-dark placeholder:text-brand-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-orange"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-brand-dark/80 block mb-1.5">
                    MESSAGE
                  </label>
                  <textarea
                    rows={3}
                    placeholder="I am interested in scheduling a private tour and learning more about lease terms..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white rounded-xl border border-brand-border px-3.5 py-2.5 text-xs text-brand-dark placeholder:text-brand-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-orange"
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  className="w-full !bg-brand-orange hover:!bg-brand-orange-hover text-white cursor-pointer"
                >
                  REQUEST A VIEWING
                </Button>

                <p className="text-[11px] text-center text-brand-muted">
                  No obligation. Your agent will confirm the time within two hours.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Neighborhood & Commute Section (Frame 10) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-16 border-t border-brand-border/60">
        <h3 className="font-serif text-3xl font-light text-brand-dark mb-6">
          Life around the neighbourhood
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Commute Pills */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white border border-brand-border/60 text-xs">
              <span className="text-brand-dark/80 font-medium">Lakes, trails and greenbelts</span>
              <span className="font-bold text-brand-orange tracking-wider">UNDER 15 MIN</span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white border border-brand-border/60 text-xs">
              <span className="text-brand-dark/80 font-medium">Austin-Bergstrom airport</span>
              <span className="font-bold text-brand-orange tracking-wider">UNDER 45 MIN</span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white border border-brand-border/60 text-xs">
              <span className="text-brand-dark/80 font-medium">Downtown Austin & 2nd St</span>
              <span className="font-bold text-brand-orange tracking-wider">UNDER 12 MIN</span>
            </div>
          </div>

          {/* Map Preview Container */}
          <div className="lg:col-span-7 relative aspect-[16/8] rounded-3xl overflow-hidden bg-brand-sand border border-brand-border/70 group shadow-md">
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80"
              alt="Austin Map"
              loading="eager"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-brand-dark/10 pointer-events-none" />
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(property.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 left-4 px-4 py-2 rounded-full bg-white text-brand-dark font-medium text-xs shadow-lg hover:bg-brand-sand flex items-center gap-1.5 transition-colors"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Similar Homes Nearby Section (Frame 10) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 pt-16 border-t border-brand-border/60">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-semibold mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
              <span>MORE LISTINGS</span>
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl font-light text-brand-dark">
              Similar homes nearby
            </h3>
          </div>

          <Button
            variant="secondary"
            size="md"
            onClick={onBack}
            className="!bg-brand-dark hover:!bg-brand-dark/90 !text-white flex items-center gap-2 cursor-pointer self-start sm:self-auto"
          >
            <span>VIEW ALL PROPERTIES</span>
            <span className="w-5 h-5 rounded-full bg-brand-orange flex items-center justify-center text-white">
              <ArrowRight className="w-3 h-3" />
            </span>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {similarProperties.map((sim) => (
            <div
              key={sim.id}
              onClick={() => onSelectProperty(sim.slug)}
              className="group cursor-pointer rounded-3xl bg-white border border-brand-border/60 p-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-brand-sand">
                  <img
                    src={sim.image}
                    alt={sim.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-semibold text-brand-dark flex items-center gap-1.5 shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                    <span>{sim.status}</span>
                  </div>
                  <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-xl bg-brand-dark/80 backdrop-blur-md text-white font-serif text-base font-bold shadow-md">
                    {sim.price}
                  </div>
                </div>

                <div className="pt-4 px-1">
                  <div className="text-xs text-brand-muted font-medium mb-1">
                    • {sim.neighborhood}
                  </div>
                  <h4 className="font-serif text-xl font-normal text-brand-dark group-hover:text-brand-orange transition-colors">
                    {sim.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-2 text-xs text-brand-muted">
                    <span>{sim.bedrooms} Beds</span>
                    <span>·</span>
                    <span>{sim.bathrooms} Baths</span>
                    <span>·</span>
                    <span>{sim.sqft.toLocaleString()} sqft</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-brand-border/60 flex items-center justify-between px-1">
                <span className="text-xs text-brand-muted">Listed by {sim.agent.name}</span>
                <div className="w-8 h-8 rounded-full bg-brand-dark text-white flex items-center justify-center group-hover:bg-brand-orange transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA Section (Frame 11) */}
      <div className="relative mt-24 py-24 px-4 sm:px-6 lg:px-8 bg-brand-dark overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
            alt="Modern Villa"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/90 to-brand-dark/60" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-white">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold tracking-wider uppercase text-white">
              <span className="w-2 h-2 rounded-full bg-brand-orange" />
              <span>LET'S TALK ABOUT YOUR NEXT MOVE</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-white leading-tight">
              A calmer way to <br />
              <span className="italic font-normal">own property</span>
            </h2>
            <p className="text-sm text-white/80 max-w-lg font-light leading-relaxed">
              Viewings seven days a week · Replies within one business day
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white text-brand-dark p-6 sm:p-7 shadow-2xl space-y-4">
              <h3 className="font-serif text-2xl font-bold text-brand-dark">
                Book a private viewing
              </h3>
              <p className="text-xs text-brand-muted">
                Tell us when suits you. An agent will confirm within two hours.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert('Thank you! Your private viewing request has been received.');
                }}
                className="space-y-3"
              >
                <input
                  type="text"
                  required
                  placeholder="FULL NAME"
                  className="w-full bg-brand-sand/50 rounded-xl border border-brand-border px-3.5 py-2.5 text-xs text-brand-dark placeholder:text-brand-muted/70 focus:outline-none focus:ring-1 focus:ring-brand-orange"
                />
                <input
                  type="tel"
                  placeholder="PHONE"
                  className="w-full bg-brand-sand/50 rounded-xl border border-brand-border px-3.5 py-2.5 text-xs text-brand-dark placeholder:text-brand-muted/70 focus:outline-none focus:ring-1 focus:ring-brand-orange"
                />
                <input
                  type="text"
                  placeholder="PREFERRED DAY"
                  className="w-full bg-brand-sand/50 rounded-xl border border-brand-border px-3.5 py-2.5 text-xs text-brand-dark placeholder:text-brand-muted/70 focus:outline-none focus:ring-1 focus:ring-brand-orange"
                />
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  className="w-full !bg-brand-orange hover:!bg-brand-orange-hover text-white cursor-pointer"
                >
                  BOOK A VIEWING
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
