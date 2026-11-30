import React, { useState, useMemo } from 'react';
import { Heart, ArrowRight, SlidersHorizontal, Search } from 'lucide-react';
import { PROPERTIES_DATA } from '../../data/propertiesData';

interface PropertiesGridProps {
  onSelectProperty: (slug: string) => void;
}

export const PropertiesGrid: React.FC<PropertiesGridProps> = ({ onSelectProperty }) => {
  const [statusFilter, setStatusFilter] = useState<'All' | 'For Sale' | 'For Rent'>('All');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [neighborhoodFilter, setNeighborhoodFilter] = useState<string>('All');
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState('');

  // Calculate counts matching the video pills
  const totalCount = PROPERTIES_DATA.length;
  const forSaleCount = PROPERTIES_DATA.filter((p) => p.status === 'For Sale').length;
  const forRentCount = PROPERTIES_DATA.filter((p) => p.status === 'For Rent').length;

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setFavorites((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const filteredProperties = useMemo(() => {
    return PROPERTIES_DATA.filter((p) => {
      // Status filter
      if (statusFilter !== 'All' && p.status !== statusFilter) return false;
      // Type filter
      if (typeFilter !== 'All' && p.type !== typeFilter) return false;
      // Neighborhood filter
      if (neighborhoodFilter !== 'All' && p.neighborhood !== neighborhoodFilter) return false;
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = p.title.toLowerCase().includes(q);
        const matchNeigh = p.neighborhood.toLowerCase().includes(q);
        const matchAgent = p.agent.name.toLowerCase().includes(q);
        if (!matchTitle && !matchNeigh && !matchAgent) return false;
      }
      return true;
    });
  }, [statusFilter, typeFilter, neighborhoodFilter, searchQuery]);

  const propertyTypes = ['All', 'Villa', 'Townhouse', 'Farmhouse', 'House', 'Apartment'];
  const neighborhoods = [
    'All',
    'Westlake Hills',
    'Lakeway',
    'Round Rock',
    'Downtown Austin',
    'Barton Creek',
    'Zilker',
    'Tarrytown'
  ];

  return (
    <section id="listings-grid" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Top Section Header with Title & Filter Pills */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-brand-border/60">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-brand-dark">
            Find your next home
          </h2>
          <p className="text-sm text-brand-muted mt-2 font-light">
            Showing {filteredProperties.length} verified Austin properties ready for private viewings
          </p>
        </div>

        {/* Video-exact Status Pills */}
        <div className="flex items-center gap-2 bg-brand-sand/50 p-1.5 rounded-full border border-brand-border/60 self-start md:self-auto">
          <button
            onClick={() => setStatusFilter('All')}
            className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer flex items-center gap-2 ${
              statusFilter === 'All'
                ? 'bg-brand-orange text-white shadow-md'
                : 'text-brand-dark/70 hover:text-brand-dark hover:bg-white/60'
            }`}
          >
            <span>All homes</span>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                statusFilter === 'All' ? 'bg-white/20 text-white' : 'bg-brand-muted/15 text-brand-dark'
              }`}
            >
              {totalCount}
            </span>
          </button>

          <button
            onClick={() => setStatusFilter('For Sale')}
            className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer flex items-center gap-2 ${
              statusFilter === 'For Sale'
                ? 'bg-brand-orange text-white shadow-md'
                : 'text-brand-dark/70 hover:text-brand-dark hover:bg-white/60'
            }`}
          >
            <span>For sale</span>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                statusFilter === 'For Sale' ? 'bg-white/20 text-white' : 'bg-brand-muted/15 text-brand-dark'
              }`}
            >
              {forSaleCount}
            </span>
          </button>

          <button
            onClick={() => setStatusFilter('For Rent')}
            className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer flex items-center gap-2 ${
              statusFilter === 'For Rent'
                ? 'bg-brand-orange text-white shadow-md'
                : 'text-brand-dark/70 hover:text-brand-dark hover:bg-white/60'
            }`}
          >
            <span>For rent</span>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                statusFilter === 'For Rent' ? 'bg-white/20 text-white' : 'bg-brand-muted/15 text-brand-dark'
              }`}
            >
              {forRentCount}
            </span>
          </button>
        </div>
      </div>

      {/* Sub-Filters: Type, Neighborhood & Search */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        {/* Type Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full scrollbar-none">
          <span className="text-xs font-medium text-brand-muted mr-1 hidden sm:inline">Type:</span>
          {propertyTypes.map((type) => (
            <button
              key={type}
              onClick={() => setTypeFilter(type)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                typeFilter === type
                  ? 'bg-brand-dark text-white'
                  : 'bg-white border border-brand-border text-brand-dark/70 hover:border-brand-dark/40'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Neighborhood & Search Controls */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <select
            value={neighborhoodFilter}
            onChange={(e) => setNeighborhoodFilter(e.target.value)}
            className="text-xs rounded-full bg-white border border-brand-border px-3.5 py-2 text-brand-dark focus:outline-none focus:ring-1 focus:ring-brand-orange cursor-pointer"
          >
            <option value="All">All Neighborhoods</option>
            {neighborhoods
              .filter((n) => n !== 'All')
              .map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
          </select>

          <div className="relative flex-1 sm:w-56">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
            <input
              type="text"
              placeholder="Search address, agent..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs rounded-full bg-white border border-brand-border pl-8 pr-3.5 py-2 text-brand-dark placeholder:text-brand-muted/70 focus:outline-none focus:ring-1 focus:ring-brand-orange"
            />
          </div>
        </div>
      </div>

      {/* Grid of 12 Properties */}
      {filteredProperties.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-brand-border">
          <SlidersHorizontal className="w-10 h-10 text-brand-muted mx-auto mb-3" />
          <h3 className="font-serif text-xl font-medium text-brand-dark">No properties match your filters</h3>
          <p className="text-sm text-brand-muted mt-1">Try resetting your status or neighborhood filters.</p>
          <button
            onClick={() => {
              setStatusFilter('All');
              setTypeFilter('All');
              setNeighborhoodFilter('All');
              setSearchQuery('');
            }}
            className="mt-4 px-4 py-2 rounded-full bg-brand-orange text-white text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
          {filteredProperties.map((property) => {
            const isFav = !!favorites[property.id];

            return (
              <div
                key={property.id}
                onClick={() => onSelectProperty(property.slug)}
                className="group cursor-pointer rounded-3xl bg-white border border-brand-border/60 p-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  {/* Image Container with Badges */}
                  <div className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-brand-sand">
                    <img
                      src={property.image}
                      alt={property.title}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80';
                      }}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Gradient Overlay for bottom readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-transparent to-black/20 pointer-events-none" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10">
                      <div className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-semibold text-brand-dark flex items-center gap-1.5 shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                        <span>{property.status}</span>
                      </div>
                      <div className="px-2.5 py-1 rounded-full bg-brand-dark/80 backdrop-blur-md text-[11px] font-medium text-white shadow-sm">
                        {property.type}
                      </div>
                    </div>

                    {/* Top Right Heart/Favorite Icon */}
                    <button
                      onClick={(e) => toggleFavorite(e, property.id)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-brand-dark hover:text-brand-orange hover:bg-white transition-all shadow-sm z-10 cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 transition-colors ${
                          isFav ? 'fill-brand-orange text-brand-orange' : 'text-brand-dark/80'
                        }`}
                      />
                    </button>

                    {/* Bottom Left Price Tag */}
                    <div className="absolute bottom-3 left-3 z-10">
                      <div className="px-3 py-1.5 rounded-xl bg-brand-dark/80 backdrop-blur-md text-white font-serif text-base sm:text-lg font-bold flex items-baseline gap-1 shadow-md border border-white/10">
                        <span>{property.price}</span>
                        {property.priceSuffix && (
                          <span className="font-sans text-[11px] text-white/80 font-normal">
                            {property.priceSuffix}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Property Details */}
                  <div className="pt-4 px-1">
                    {/* Location with Orange Dot */}
                    <div className="flex items-center gap-1.5 text-xs text-brand-muted font-medium mb-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                      <span>{property.neighborhood}</span>
                    </div>

                    {/* Title */}
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-brand-dark group-hover:text-brand-orange transition-colors duration-200">
                      {property.title}
                    </h3>

                    {/* Specs Pills */}
                    <div className="flex items-center gap-2 mt-3 text-xs text-brand-muted">
                      <span className="px-2.5 py-1 rounded-lg bg-brand-sand/70 text-brand-dark/80 font-medium">
                        {property.bedrooms} Beds
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-brand-sand/70 text-brand-dark/80 font-medium">
                        {property.bathrooms} Baths
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-brand-sand/70 text-brand-dark/80 font-medium">
                        {property.sqft.toLocaleString()} sqft
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Row: Agent & Arrow Button */}
                <div className="pt-4 mt-5 border-t border-brand-border/60 flex items-center justify-between px-1">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={property.agent.image}
                      alt={property.agent.name}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80';
                      }}
                      className="w-7 h-7 rounded-full object-cover border border-brand-border"
                    />
                    <div className="text-[11px] leading-tight">
                      <span className="text-brand-muted block">Listed by</span>
                      <span className="font-semibold text-brand-dark">{property.agent.name}</span>
                    </div>
                  </div>

                  <div className="w-9 h-9 rounded-full bg-brand-dark text-white flex items-center justify-center group-hover:bg-brand-orange transition-colors duration-300">
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
