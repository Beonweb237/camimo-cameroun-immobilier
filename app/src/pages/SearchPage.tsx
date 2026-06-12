import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, MapIcon, LayoutList, LayoutGrid, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { listings as allListings, cities, propertyTypes, advanceOptions, equipmentOptions, getNeighborhoodsForCity } from '@/data/mockData';
import { useI18n } from '@/context/I18nContext';
import SearchableSelect from '@/components/SearchableSelect';
import ListingCard from '@/components/ListingCard';

type ViewMode = 'list' | 'grid' | 'map';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const { t, lang } = useI18n();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const s: any = t('search');
  const a = t('actions') as Record<string, string>;
  const sortLabels = s.sort as Record<string, string> || {};

  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortBy, setSortBy] = useState('pertinence');
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState({
    transaction: (searchParams.get('type') as 'rent' | 'sale') || 'rent',
    city: searchParams.get('city') || '',
    neighborhood: searchParams.get('neighborhood') || '',
    propertyType: searchParams.get('property') || '',
    minPrice: 0,
    maxPrice: Number(searchParams.get('max_price')) || 2000000,
    bedrooms: [] as number[],
    bathrooms: [] as number[],
    minArea: 0,
    maxArea: 500,
    advance: '',
    equipments: [] as string[],
    verifiedOnly: false,
  });

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.city) count++;
    if (filters.neighborhood) count++;
    if (filters.propertyType) count++;
    if (filters.minPrice > 0 || filters.maxPrice < 2000000) count++;
    if (filters.bedrooms.length) count++;
    if (filters.bathrooms.length) count++;
    if (filters.minArea > 0 || filters.maxArea < 500) count++;
    if (filters.advance) count++;
    if (filters.equipments.length) count++;
    if (filters.verifiedOnly) count++;
    return count;
  }, [filters]);

  const filteredListings = useMemo(() => {
    let result = allListings.filter(l => {
      if (filters.transaction && l.transaction !== filters.transaction) return false;
      if (filters.city && l.city !== filters.city) return false;
      if (filters.neighborhood && l.neighborhood !== filters.neighborhood) return false;
      if (filters.propertyType && l.type !== filters.propertyType) return false;
      if (l.price < filters.minPrice || l.price > filters.maxPrice) return false;
      if (filters.bedrooms.length && !filters.bedrooms.includes(l.bedrooms)) return false;
      if (filters.bathrooms.length && !filters.bathrooms.includes(l.bathrooms)) return false;
      if (l.area < filters.minArea || l.area > filters.maxArea) return false;
      if (filters.advance && l.advanceRent !== filters.advance) return false;
      if (filters.equipments.length && !filters.equipments.every(e => l.equipments.includes(e))) return false;
      if (filters.verifiedOnly && !l.badges.includes('verifie')) return false;
      return true;
    });

    switch (sortBy) {
      case 'prix_asc': result.sort((a, b) => a.price - b.price); break;
      case 'prix_desc': result.sort((a, b) => b.price - a.price); break;
      case 'recent': result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); break;
      case 'vues': result.sort((a, b) => b.views - a.views); break;
    }

    return result;
  }, [filters, sortBy]);

  const updateFilter = (key: string, value: unknown) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const toggleArrayFilter = (key: 'bedrooms' | 'bathrooms' | 'equipments', value: number | string) => {
    setFilters(prev => {
      const arr = prev[key] as (number | string)[];
      const exists = arr.includes(value);
      return { ...prev, [key]: exists ? arr.filter(v => v !== value) : [...arr, value] };
    });
  };

  const resetFilters = () => {
    setFilters({
      transaction: 'rent', city: '', neighborhood: '', propertyType: '',
      minPrice: 0, maxPrice: 2000000, bedrooms: [], bathrooms: [],
      minArea: 0, maxArea: 500, advance: '', equipments: [], verifiedOnly: false,
    });
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Transaction */}
      <div>
        <label className="text-sm font-semibold text-[#2c3e50] mb-2 block">{(s.transaction as string) || 'Transaction'}</label>
        <div className="flex gap-2">
          {['rent', 'sale'].map(tr => (
            <button
              key={tr}
              onClick={() => updateFilter('transaction', tr)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${filters.transaction === tr ? 'bg-[#1a5f7a] text-white' : 'bg-[#f5f6fa] text-[#7f8c8d]'}`}
            >
              {tr === 'rent' ? ((s.rent || t('hero.transaction.rent')) as string) : ((s.sale || t('hero.transaction.sale')) as string)}
            </button>
          ))}
        </div>
      </div>

      {/* City */}
      <div>
        <label className="text-sm font-semibold text-[#2c3e50] mb-2 block">{(s.city as string) || 'Ville'}</label>
        <SearchableSelect
          options={[{ value: '', label: lang === 'en' ? 'All cities' : 'Toutes les villes' }, ...cities.map(c => ({ value: c.id, label: lang === 'en' ? c.nameEn : c.name }))]}
          value={filters.city}
          onChange={(val) => { updateFilter('city', val); updateFilter('neighborhood', ''); }}
          placeholder={lang === 'en' ? 'All cities' : 'Toutes les villes'}
          searchPlaceholder={lang === 'en' ? 'Search city...' : 'Rechercher une ville...'}
          emptyMessage={lang === 'en' ? 'No city found' : 'Aucune ville trouvee'}
        />
      </div>

      {/* Neighborhood - dynamic */}
      {filters.city && getNeighborhoodsForCity(filters.city).length > 0 && (
        <div>
          <label className="text-sm font-semibold text-[#2c3e50] mb-2 block">{(s.neighborhood as string) || 'Quartier'}</label>
          <SearchableSelect
            options={[{ value: '', label: lang === 'en' ? 'All neighborhoods' : 'Tous les quartiers' }, ...getNeighborhoodsForCity(filters.city).map(n => ({ value: n, label: n }))]}
            value={filters.neighborhood}
            onChange={(val) => updateFilter('neighborhood', val)}
            placeholder={lang === 'en' ? 'All neighborhoods' : 'Tous les quartiers'}
            searchPlaceholder={lang === 'en' ? 'Search neighborhood...' : 'Rechercher un quartier...'}
            emptyMessage={lang === 'en' ? 'No neighborhood found' : 'Aucun quartier trouve'}
          />
        </div>
      )}

      {/* Property Type */}
      <div>
        <label className="text-sm font-semibold text-[#2c3e50] mb-2 block">{(s.propertyType as string) || 'Type de bien'}</label>
        <div className="space-y-1 max-h-48 overflow-y-auto">
          {propertyTypes.map(pt => (
            <label key={pt.id} className="flex items-center gap-2 py-1 cursor-pointer">
              <Checkbox
                checked={filters.propertyType === pt.id}
                onCheckedChange={() => updateFilter('propertyType', filters.propertyType === pt.id ? '' : pt.id)}
              />
              <span className="text-sm text-[#2c3e50]">{pt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <label className="text-sm font-semibold text-[#2c3e50] mb-2 block">{(s.priceRange as string) || 'Budget max'}: {filters.maxPrice.toLocaleString()} FCFA</label>
        <Slider value={[filters.maxPrice]} onValueChange={v => updateFilter('maxPrice', v[0])} max={2000000} step={50000} />
        <div className="flex justify-between text-xs text-[#7f8c8d] mt-1">
          <span>0</span>
          <span>2,000,000 FCFA</span>
        </div>
      </div>

      {/* Bedrooms */}
      <div>
        <label className="text-sm font-semibold text-[#2c3e50] mb-2 block">{(s.bedrooms as string) || 'Chambres'}</label>
        <div className="flex gap-2">
          {[0, 1, 2, 3, 4].map(n => (
            <button
              key={n}
              onClick={() => toggleArrayFilter('bedrooms', n)}
              className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${filters.bedrooms.includes(n) ? 'bg-[#1a5f7a] text-white' : 'bg-[#f5f6fa] text-[#7f8c8d]'}`}
            >
              {n === 4 ? '4+' : n}
            </button>
          ))}
        </div>
      </div>

      {/* Bathrooms */}
      <div>
        <label className="text-sm font-semibold text-[#2c3e50] mb-2 block">{(s.bathrooms as string) || 'Salles de bain'}</label>
        <div className="flex gap-2">
          {[1, 2, 3].map(n => (
            <button
              key={n}
              onClick={() => toggleArrayFilter('bathrooms', n)}
              className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${filters.bathrooms.includes(n) ? 'bg-[#1a5f7a] text-white' : 'bg-[#f5f6fa] text-[#7f8c8d]'}`}
            >
              {n}+
            </button>
          ))}
        </div>
      </div>

      {/* Area */}
      <div>
        <label className="text-sm font-semibold text-[#2c3e50] mb-2 block">{(s.area as string) || 'Superficie'}: {filters.minArea}-{filters.maxArea} m²</label>
        <Slider value={[filters.minArea, filters.maxArea]} onValueChange={v => { updateFilter('minArea', v[0]); updateFilter('maxArea', v[1]); }} max={500} step={10} />
      </div>

      {/* Advance Rent */}
      <div>
        <label className="text-sm font-semibold text-[#2c3e50] mb-2 block">{(s.advanceRent as string) || 'Avance loyer'}</label>
        <div className="space-y-1">
          {advanceOptions.map(ao => (
            <label key={ao.id} className="flex items-center gap-2 py-1 cursor-pointer">
              <Checkbox checked={filters.advance === ao.id} onCheckedChange={() => updateFilter('advance', filters.advance === ao.id ? '' : ao.id)} />
              <span className="text-sm text-[#2c3e50]">{ao.label}</span>
              {ao.popular && <span className="text-xs bg-[#f9d423] text-[#2c3e50] px-1.5 py-0.5 rounded-full">{lang === 'en' ? 'Popular' : 'Populaire'}</span>}
            </label>
          ))}
        </div>
      </div>

      {/* Equipments */}
      <div>
        <label className="text-sm font-semibold text-[#2c3e50] mb-2 block">{(s.equipments as string) || 'Equipements'}</label>
        <div className="space-y-1">
          {equipmentOptions.map(eq => (
            <label key={eq.id} className="flex items-center gap-2 py-1 cursor-pointer">
              <Checkbox
                checked={filters.equipments.includes(eq.id)}
                onCheckedChange={() => toggleArrayFilter('equipments', eq.id)}
              />
              <span className="text-sm text-[#2c3e50]">{eq.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Verified */}
      <div>
        <label className="flex items-center gap-2 cursor-pointer">
          <Checkbox checked={filters.verifiedOnly} onCheckedChange={v => updateFilter('verifiedOnly', !!v)} />
          <span className="text-sm text-[#2c3e50]">{(s.verifiedOnly as string) || 'Annonces verifiees uniquement'}</span>
        </label>
      </div>

      <Button onClick={resetFilters} variant="outline" className="w-full rounded-lg">
        {a.reset || 'Reinitialiser les filtres'}
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f5f6fa] pt-[72px]">
      {/* Top Filter Bar */}
      <div className="sticky top-[72px] z-40 bg-white border-b border-[#e0e0e0] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center gap-3 flex-wrap">
            {/* Mobile Filter Button */}
            <Sheet open={showFilters} onOpenChange={setShowFilters}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="lg:hidden rounded-lg gap-2">
                  <SlidersHorizontal className="w-4 h-4" />
                  {(s.filters as string) || 'Filtres'}
                  {activeFiltersCount > 0 && (
                    <span className="w-5 h-5 bg-[#1a5f7a] text-white rounded-full text-xs flex items-center justify-center">{activeFiltersCount}</span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>{(s.filters as string) || 'Filtres'}</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <FilterContent />
                </div>
              </SheetContent>
            </Sheet>

            {/* Active Filter Pills */}
            <div className="flex items-center gap-2 flex-wrap flex-1">
              {filters.city && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#1a5f7a]/10 text-[#1a5f7a] rounded-full text-sm">
                  {cities.find(c => c.id === filters.city)?.name}
                  <button onClick={() => { updateFilter('city', ''); updateFilter('neighborhood', ''); }}><X className="w-3 h-3" /></button>
                </span>
              )}
              {filters.neighborhood && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#1a5f7a]/10 text-[#1a5f7a] rounded-full text-sm">
                  {filters.neighborhood}
                  <button onClick={() => updateFilter('neighborhood', '')}><X className="w-3 h-3" /></button>
                </span>
              )}
              {filters.propertyType && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#1a5f7a]/10 text-[#1a5f7a] rounded-full text-sm">
                  {propertyTypes.find(pt => pt.id === filters.propertyType)?.label}
                  <button onClick={() => updateFilter('propertyType', '')}><X className="w-3 h-3" /></button>
                </span>
              )}
              {(filters.minPrice > 0 || filters.maxPrice < 2000000) && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#1a5f7a]/10 text-[#1a5f7a] rounded-full text-sm">
                  Max {filters.maxPrice.toLocaleString()} FCFA
                  <button onClick={() => updateFilter('maxPrice', 2000000)}><X className="w-3 h-3" /></button>
                </span>
              )}
              {filters.bedrooms.length > 0 && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#1a5f7a]/10 text-[#1a5f7a] rounded-full text-sm">
                  {filters.bedrooms.join(', ')} {s.bedroomsLabel || 'ch.'}
                  <button onClick={() => updateFilter('bedrooms', [])}><X className="w-3 h-3" /></button>
                </span>
              )}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2">
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="text-sm border border-[#e0e0e0] rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:border-[#1a5f7a]"
              >
                <option value="pertinence">{sortLabels.relevance || 'Pertinence'}</option>
                <option value="prix_asc">{sortLabels.priceAsc || 'Prix croissant'}</option>
                <option value="prix_desc">{sortLabels.priceDesc || 'Prix decroissant'}</option>
                <option value="recent">{sortLabels.recent || 'Plus recent'}</option>
                <option value="vues">{sortLabels.views || 'Plus vu'}</option>
              </select>

              {/* View Toggle */}
              <div className="hidden sm:flex items-center border border-[#e0e0e0] rounded-lg overflow-hidden">
                <button onClick={() => setViewMode('list')} className={`p-1.5 ${viewMode === 'list' ? 'bg-[#1a5f7a] text-white' : 'text-[#7f8c8d]'}`}>
                  <LayoutList className="w-4 h-4" />
                </button>
                <button onClick={() => setViewMode('grid')} className={`p-1.5 ${viewMode === 'grid' ? 'bg-[#1a5f7a] text-white' : 'text-[#7f8c8d]'}`}>
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button onClick={() => setViewMode('map')} className={`p-1.5 ${viewMode === 'map' ? 'bg-[#1a5f7a] text-white' : 'text-[#7f8c8d]'}`}>
                  <MapIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Results Count */}
        <p className="text-sm text-[#7f8c8d] mb-4">
          {filteredListings.length} {(s.resultsFound as string) || 'annonces trouvees'}
        </p>

        <div className="flex gap-6">
          {/* Sidebar Filters - Desktop */}
          <div className="hidden lg:block w-72 shrink-0">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0] sticky top-[140px]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-[#2c3e50]">{(s.filters as string) || 'Filtres'}</h3>
                {activeFiltersCount > 0 && (
                  <button onClick={resetFilters} className="text-xs text-[#c84b31] hover:underline">
                    {a.reset || 'Reinitialiser'} ({activeFiltersCount})
                  </button>
                )}
              </div>
              <FilterContent />
            </div>
          </div>

          {/* Results */}
          <div className="flex-1">
            {filteredListings.length === 0 ? (
              <div className="text-center py-20">
                <Search className="w-16 h-16 text-[#e0e0e0] mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-[#2c3e50] mb-2">{(s.noResults as string) || 'Aucune annonce trouvee'}</h3>
                <p className="text-[#7f8c8d] mb-6">{lang === 'en' ? 'Try changing your filters' : 'Essayez de modifier vos filtres'}</p>
                <Button onClick={resetFilters} variant="outline" className="rounded-lg">
                  {a.reset || 'Reinitialiser les filtres'}
                </Button>
              </div>
            ) : (
              <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 gap-6' : 'space-y-4'}>
                {filteredListings.map((listing, i) => (
                  <motion.div
                    key={listing.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <ListingCard listing={listing} layout={viewMode === 'list' ? 'list' : 'grid'} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
