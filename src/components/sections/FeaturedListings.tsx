import React, { useState } from 'react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { PROPERTIES_DATA } from '../../data/mockData';
import { Property } from '../../types/realestate';
import { motion } from 'framer-motion';
import { X, Bed, Bath, Square, MapPin } from 'lucide-react';

interface FeaturedListingsProps {
  onSelectProperty?: (property: Property) => void;
  onNavigate?: (view: 'properties') => void;
}

export const FeaturedListings: React.FC<FeaturedListingsProps> = ({ onNavigate }) => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'For Sale' | 'For Rent' | 'House' | 'Townhouse' | 'Farmhouse'>('All');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const filters: Array<'All' | 'For Sale' | 'For Rent' | 'House' | 'Townhouse' | 'Farmhouse'> = [
    'All',
    'For Sale',
    'For Rent',
    'House',
    'Townhouse',
    'Farmhouse'
  ];

  const filteredProperties = PROPERTIES_DATA.filter((prop) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'For Sale' || activeFilter === 'For Rent') {
      return prop.status === activeFilter;
    }
    return prop.type === activeFilter;
  });

  return (
    <section id="properties" className="relative w-full bg-brand-light">
      {/* Section Header (Above the sticky cards) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4">
          <Badge variant="orange">Featured Listings</Badge>
          <h2 className="text-3xl sm:text-5xl font-serif text-brand-dark leading-[1.15]">
            Homes for sale & rent this week
          </h2>
        </div>

        {/* Filter Pills & View All CTA */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex items-center gap-1.5 flex-wrap">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  activeFilter === filter
                    ? 'bg-brand-dark text-white shadow-soft'
                    : 'bg-white text-brand-dark/70 hover:bg-brand-sand border border-brand-border'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <Button
            variant="dark"
            size="sm"
            withArrow={true}
            onClick={() => {
              onNavigate?.('properties');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="cursor-pointer"
          >
            View All Properties
          </Button>
        </div>
      </div>

      {/* 
        Sticky Card Deck (Scroll-driven curtain overlap effect)
        Matching the video clip: Each card is 100vh and sticks to top-0.
        As the user swipes up on the trackpad, the next card slides up directly over the previous one.
      */}
      <div className="relative w-full">
        {filteredProperties.map((property, idx) => {
          // Incrementing z-index so each card stacks cleanly over the prior ones
          const zIndex = (idx + 1) * 10;

          return (
            <div
              key={property.id}
              style={{ zIndex }}
              className="sticky top-0 w-full h-screen min-h-[640px] flex items-center justify-center overflow-hidden shadow-[0_-25px_60px_rgba(0,0,0,0.35)] transition-shadow"
            >
              {/* Full-bleed background villa image */}
              <div className="absolute inset-0 z-0">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover object-center filter brightness-[0.96]"
                />
                {/* Subtle cinematic gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/20" />
              </div>

              {/* Floating White Spec Card (Exact replica of video clip frames 3, 5, 7, 20) */}
              <div className="relative z-10 w-full max-w-xl mx-4 sm:mx-6 p-6 sm:p-8 rounded-3xl bg-white shadow-float border border-white/80 transition-transform duration-300">
                {/* Badges & Neighborhood */}
                <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border border-brand-orange text-brand-orange bg-brand-orange/5">
                      {property.status}
                    </span>
                    <span className="px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border border-brand-border text-brand-dark bg-brand-light">
                      {property.type}
                    </span>
                  </div>
                  <span className="text-xs font-bold tracking-widest text-brand-orange uppercase">
                    {property.neighborhood}
                  </span>
                </div>

                {/* Title in Fraunces Serif */}
                <h3 className="font-serif text-2xl sm:text-4xl font-medium text-brand-dark mb-5 tracking-tight">
                  {property.title}
                </h3>

                {/* 3 Terracotta / Rust Stat Chips */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="py-3 px-2 rounded-2xl bg-brand-terracotta text-white text-center shadow-soft">
                    <span className="font-serif text-2xl sm:text-3xl font-bold block leading-none">
                      {property.beds}
                    </span>
                    <span className="text-[10px] sm:text-[11px] uppercase tracking-wider opacity-90 mt-1.5 block">
                      Beds
                    </span>
                  </div>

                  <div className="py-3 px-2 rounded-2xl bg-brand-terracotta text-white text-center shadow-soft">
                    <span className="font-serif text-2xl sm:text-3xl font-bold block leading-none">
                      {property.baths}
                    </span>
                    <span className="text-[10px] sm:text-[11px] uppercase tracking-wider opacity-90 mt-1.5 block">
                      Baths
                    </span>
                  </div>

                  <div className="py-3 px-2 rounded-2xl bg-brand-terracotta text-white text-center shadow-soft">
                    <span className="font-serif text-2xl sm:text-3xl font-bold block leading-none">
                      {property.sqft.toLocaleString()}
                    </span>
                    <span className="text-[10px] sm:text-[11px] uppercase tracking-wider opacity-90 mt-1.5 block">
                      Sq ft
                    </span>
                  </div>
                </div>

                {/* Price & Action Button */}
                <div className="flex items-center justify-between gap-4 pt-2 border-t border-brand-border">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-brand-muted block">
                      {property.status === 'For Rent' ? 'Monthly Rent' : 'Asking'}
                    </span>
                    <span className="font-serif text-2xl sm:text-3xl font-bold text-brand-orange">
                      ${property.price.toLocaleString()}
                      {property.status === 'For Rent' && <span className="text-xs font-sans font-normal text-brand-muted"> /mo</span>}
                    </span>
                  </div>

                  <Button size="md" onClick={() => setSelectedProperty(property)}>
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Property Quick-View Modal */}
      {selectedProperty && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-float p-6 sm:p-8 relative"
          >
            <button
              onClick={() => setSelectedProperty(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-brand-light hover:bg-brand-sand transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 text-brand-dark" />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-orange text-white">
                {selectedProperty.status}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-light text-brand-dark">
                {selectedProperty.type}
              </span>
              <span className="text-xs font-bold text-brand-orange ml-auto flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {selectedProperty.neighborhood}
              </span>
            </div>

            <h3 className="font-serif text-3xl text-brand-dark mb-4">
              {selectedProperty.title}
            </h3>

            {/* Gallery Image */}
            <div className="w-full h-72 sm:h-96 rounded-2xl overflow-hidden mb-6">
              <img
                src={selectedProperty.image}
                alt={selectedProperty.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Specs */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="p-3 rounded-2xl bg-brand-light flex items-center gap-3">
                <Bed className="w-5 h-5 text-brand-orange" />
                <div>
                  <span className="text-sm font-bold block">{selectedProperty.beds} Bedrooms</span>
                  <span className="text-[11px] text-brand-muted">Private suites</span>
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-brand-light flex items-center gap-3">
                <Bath className="w-5 h-5 text-brand-orange" />
                <div>
                  <span className="text-sm font-bold block">{selectedProperty.baths} Bathrooms</span>
                  <span className="text-[11px] text-brand-muted">Spa finishes</span>
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-brand-light flex items-center gap-3">
                <Square className="w-5 h-5 text-brand-orange" />
                <div>
                  <span className="text-sm font-bold block">{selectedProperty.sqft.toLocaleString()} Sq Ft</span>
                  <span className="text-[11px] text-brand-muted">Living area</span>
                </div>
              </div>
            </div>

            <p className="text-brand-muted text-sm leading-relaxed mb-6">
              {selectedProperty.description}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-brand-border">
              <div>
                <span className="text-xs uppercase font-bold text-brand-muted block">Price</span>
                <span className="font-serif text-3xl font-bold text-brand-orange">
                  ${selectedProperty.price.toLocaleString()}
                </span>
              </div>
              <Button size="lg" onClick={() => setSelectedProperty(null)}>
                Book Private Tour
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};
