import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight, ChevronLeft, Upload, Camera, MapPin, Bed,
  DollarSign, Check, Home, Wind, Car, Wifi,
  Droplet, Sofa, Zap, ChefHat, Square, TreePalm, Shield, CheckCircle,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/context/I18nContext';
import SearchableSelect from '@/components/SearchableSelect';
import { propertyTypes, advanceOptions, cities, getNeighborhoodsForCity } from '@/data/mockData';

const equipmentList = [
  { id: 'ac', label: 'Climatisation', icon: Wind },
  { id: 'parking', label: 'Parking', icon: Car },
  { id: 'gardien', label: 'Gardien', icon: Shield },
  { id: 'groupe_electrogene', label: 'Groupe electrogene', icon: Zap },
  { id: 'meubles', label: 'Meubles', icon: Sofa },
  { id: 'internet', label: 'Internet', icon: Wifi },
  { id: 'eau_chaude', label: 'Eau chaude', icon: Droplet },
  { id: 'cuisine_equipee', label: 'Cuisine equipee', icon: ChefHat },
  { id: 'balcon', label: 'Balcon', icon: Square },
  { id: 'jardin', label: 'Jardin', icon: TreePalm },
];

export default function PublishPage() {
  const navigate = useNavigate();
  const { t, lang } = useI18n();
  const p = t('publish') as Record<string, string>;
  const a = t('actions') as Record<string, string>;
  const eqLabels = t('equipments') as Record<string, string>;

  const steps = [
    { id: 1, label: p.step1 || 'Type', icon: Home },
    { id: 2, label: p.step2 || 'Localisation', icon: MapPin },
    { id: 3, label: p.step3 || 'Caracteristiques', icon: Bed },
    { id: 4, label: p.step4 || 'Photos', icon: Camera },
    { id: 5, label: p.step5 || 'Prix', icon: DollarSign },
    { id: 6, label: p.step6 || 'Confirmation', icon: Check },
  ];

  const [currentStep, setCurrentStep] = useState(1);
  const [success, setSuccess] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [form, setForm] = useState({
    transaction: 'rent' as 'rent' | 'sale',
    propertyType: '',
    city: '',
    neighborhood: '',
    address: '',
    bedrooms: 1,
    bathrooms: 1,
    area: 50,
    floor: 'RDC',
    standing: 'standard' as string,
    equipments: [] as string[],
    advance: '',
    price: '',
    negotiable: false,
    description: '',
    photos: [] as string[],
    terms: false,
  });

  const updateForm = (key: string, value: unknown) => setForm(prev => ({ ...prev, [key]: value }));
  const toggleEquip = (id: string) => {
    setForm(prev => ({
      ...prev,
      equipments: prev.equipments.includes(id) ? prev.equipments.filter(e => e !== id) : [...prev.equipments, id],
    }));
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const newPhotos = ['/assets/listing-studio-1.jpg', '/assets/listing-2chambres-1.jpg', '/assets/listing-3chambres-1.jpg'];
    setForm(prev => ({ ...prev, photos: [...prev.photos, ...newPhotos].slice(0, 20) }));
  }, []);

  const canProceed = () => {
    switch (currentStep) {
      case 1: return !!form.propertyType;
      case 2: return !!form.city && !!form.neighborhood;
      case 3: return form.area > 0;
      case 4: return form.photos.length >= 1;
      case 5: return !!form.price && form.description.length >= 100;
      case 6: return form.terms;
      default: return true;
    }
  };

  const handleSubmit = () => {
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f6fa] pt-[72px]">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center max-w-md mx-auto px-4">
          <div className="w-24 h-24 bg-[#2ecc71] rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-[#2c3e50] mb-3">{p.successTitle || 'Annonce soumise !'}</h1>
          <p className="text-[#7f8c8d] mb-2">{p.successDesc || 'Votre annonce sera publiee apres validation par notre equipe.'}</p>
          <p className="text-sm text-[#1a5f7a] font-medium mb-8">{p.avgDelay || 'Delai moyen : sous 4h'}</p>
          <div className="flex gap-3 justify-center">
            <Button variant="outline" onClick={() => navigate('/dashboard')} className="rounded-xl">{t('nav.dashboard')}</Button>
            <Button onClick={() => { setSuccess(false); setCurrentStep(1); setForm({ ...form, propertyType: '', photos: [], price: '', description: '', terms: false }); }} className="bg-[#1a5f7a] hover:bg-[#0d3d4d] rounded-xl">
              {p.newAd || 'Nouvelle annonce'}
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f6fa] pt-[72px]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, i) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all ${currentStep >= step.id ? 'bg-[#1a5f7a] text-white' : 'bg-[#e0e0e0] text-[#7f8c8d]'}`}>
                  {currentStep > step.id ? <Check className="w-5 h-5" /> : step.id}
                </div>
                {i < steps.length - 1 && <div className={`flex-1 h-1 mx-2 rounded ${currentStep > step.id ? 'bg-[#1a5f7a]' : 'bg-[#e0e0e0]'}`} />}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-[#7f8c8d]">
            {steps.map(s => <span key={s.id} className="w-10 text-center">{s.label}</span>)}
          </div>
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Step 1: Type */}
            {currentStep === 1 && (
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <h2 className="text-xl font-bold text-[#2c3e50] mb-6">{p.transactionType || 'Type de transaction'}</h2>
                <div className="flex gap-4 mb-8">
                  {['rent', 'sale'].map(tr => (
                    <button key={tr} onClick={() => updateForm('transaction', tr)}
                      className={`flex-1 py-4 rounded-xl text-center font-medium transition-all ${form.transaction === tr ? 'bg-[#1a5f7a] text-white shadow-md' : 'bg-[#f5f6fa] text-[#7f8c8d] hover:bg-[#e0e0e0]'}`}>
                      {tr === 'rent' ? (p.rent || 'Location') : (p.sale || 'Vente')}
                    </button>
                  ))}
                </div>
                <h3 className="text-lg font-semibold text-[#2c3e50] mb-4">{p.propertyTypeLabel || 'Type de bien'}</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {propertyTypes.map(pt => (
                    <button key={pt.id} onClick={() => updateForm('propertyType', pt.id)}
                      className={`p-4 rounded-xl border-2 text-center transition-all ${form.propertyType === pt.id ? 'border-[#1a5f7a] bg-[#1a5f7a]/5' : 'border-[#e0e0e0] hover:border-[#1a5f7a]/30'}`}>
                      <Home className={`w-6 h-6 mx-auto mb-2 ${form.propertyType === pt.id ? 'text-[#1a5f7a]' : 'text-[#7f8c8d]'}`} />
                      <span className={`text-sm font-medium ${form.propertyType === pt.id ? 'text-[#1a5f7a]' : 'text-[#2c3e50]'}`}>{pt.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Location */}
            {currentStep === 2 && (
              <div className="bg-white rounded-2xl p-8 shadow-sm space-y-6">
                <h2 className="text-xl font-bold text-[#2c3e50]">{p.step2 || 'Localisation'}</h2>
                <div>
                  <label className="text-sm font-medium text-[#2c3e50] mb-2 block">{(p.cityLabel || t('search.city')) as string}</label>
                  <SearchableSelect
                    options={[{ value: '', label: p.chooseCity || 'Selectionnez une ville' }, ...cities.map(c => ({ value: c.id, label: lang === 'en' ? c.nameEn : c.name }))]}
                    value={form.city}
                    onChange={(val) => { updateForm('city', val); updateForm('neighborhood', ''); }}
                    placeholder={p.chooseCity || 'Selectionnez une ville'}
                    searchPlaceholder={lang === 'en' ? 'Search city...' : 'Rechercher une ville...'}
                    emptyMessage={lang === 'en' ? 'No city found' : 'Aucune ville trouvee'}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#2c3e50] mb-2 block">{(p.neighborhoodLabel || t('search.neighborhood')) as string}</label>
                  {form.city && getNeighborhoodsForCity(form.city).length > 0 ? (
                    <SearchableSelect
                      options={[
                        { value: '', label: p.chooseNeighborhood || 'Selectionnez un quartier' },
                        ...getNeighborhoodsForCity(form.city).map(n => ({ value: n, label: n })),
                        { value: 'autre', label: p.other || 'Autre (preciser ci-dessous)' },
                      ]}
                      value={form.neighborhood}
                      onChange={(val) => updateForm('neighborhood', val)}
                      placeholder={p.chooseNeighborhood || 'Selectionnez un quartier'}
                      searchPlaceholder={lang === 'en' ? 'Search neighborhood...' : 'Rechercher un quartier...'}
                      emptyMessage={lang === 'en' ? 'No neighborhood found' : 'Aucun quartier trouve'}
                    />
                  ) : (
                    <p className="text-sm text-[#7f8c8d] mb-2">{p.chooseCityFirst || 'Choissez une ville d\'abord'}</p>
                  )}
                  {(!form.city || form.neighborhood === 'autre') && (
                    <input
                      type="text"
                      value={form.neighborhood === 'autre' ? '' : form.neighborhood}
                      onChange={e => updateForm('neighborhood', e.target.value)}
                      placeholder={p.enterNeighborhood || 'Precisez le quartier...'}
                      className="w-full p-3 rounded-xl border border-[#e0e0e0] focus:outline-none focus:border-[#1a5f7a] mt-2"
                    />
                  )}
                </div>
                <div>
                  <label className="text-sm font-medium text-[#2c3e50] mb-2 block">{p.addressLabel || 'Adresse / Repere'}</label>
                  <textarea value={form.address} onChange={e => updateForm('address', e.target.value)} placeholder={p.addressPlaceholder || 'Decrivez l\'acces au bien...'} rows={3} className="w-full p-3 rounded-xl border border-[#e0e0e0] focus:outline-none focus:border-[#1a5f7a] resize-none" />
                </div>
              </div>
            )}

            {/* Step 3: Characteristics */}
            {currentStep === 3 && (
              <div className="bg-white rounded-2xl p-8 shadow-sm space-y-6">
                <h2 className="text-xl font-bold text-[#2c3e50]">{p.step3 || 'Caracteristiques'}</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-[#2c3e50] mb-2 block">{(p.bedroomsLabel || t('search.bedrooms')) as string}</label>
                    <div className="flex items-center gap-3">
                      <button onClick={() => updateForm('bedrooms', Math.max(0, form.bedrooms - 1))} className="w-10 h-10 rounded-lg bg-[#f5f6fa] text-[#2c3e50] font-bold">-</button>
                      <span className="text-lg font-medium w-8 text-center">{form.bedrooms}</span>
                      <button onClick={() => updateForm('bedrooms', Math.min(20, form.bedrooms + 1))} className="w-10 h-10 rounded-lg bg-[#f5f6fa] text-[#2c3e50] font-bold">+</button>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[#2c3e50] mb-2 block">{(p.bathroomsLabel || t('search.bathrooms')) as string}</label>
                    <div className="flex items-center gap-3">
                      <button onClick={() => updateForm('bathrooms', Math.max(1, form.bathrooms - 1))} className="w-10 h-10 rounded-lg bg-[#f5f6fa] text-[#2c3e50] font-bold">-</button>
                      <span className="text-lg font-medium w-8 text-center">{form.bathrooms}</span>
                      <button onClick={() => updateForm('bathrooms', Math.min(10, form.bathrooms + 1))} className="w-10 h-10 rounded-lg bg-[#f5f6fa] text-[#2c3e50] font-bold">+</button>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-[#2c3e50] mb-2 block">{(p.areaLabel || t('search.area')) as string}: {form.area}m²</label>
                  <input type="range" min="10" max="1000" value={form.area} onChange={e => updateForm('area', Number(e.target.value))} className="w-full accent-[#1a5f7a]" />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#2c3e50] mb-2 block">{p.floorLabel || 'Etage'}</label>
                  <div className="flex gap-2">
                    {['RDC', '1', '2', '3+'].map(f => (
                      <button key={f} onClick={() => updateForm('floor', f)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${form.floor === f ? 'bg-[#1a5f7a] text-white' : 'bg-[#f5f6fa] text-[#7f8c8d]'}`}>{f}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-[#2c3e50] mb-2 block">{p.standingLabel || 'Standing'}</label>
                  <div className="flex gap-2">
                    {['standard', 'moyen', 'haut'].map(s => (
                      <button key={s} onClick={() => updateForm('standing', s)} className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${form.standing === s ? 'bg-[#1a5f7a] text-white' : 'bg-[#f5f6fa] text-[#7f8c8d]'}`}>{s}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-[#2c3e50] mb-2 block">{(p.advanceLabel || t('search.advanceRent')) as string}</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {advanceOptions.map(ao => (
                      <button key={ao.id} onClick={() => updateForm('advance', ao.id)}
                        className={`p-3 rounded-xl border-2 text-center transition-all ${form.advance === ao.id ? 'border-[#1a5f7a] bg-[#1a5f7a]/5' : 'border-[#e0e0e0]'}`}>
                        <span className="text-sm font-medium">{ao.label}</span>
                        {ao.popular && <span className="block text-xs text-[#f39c12]">{lang === 'en' ? 'Popular' : 'Populaire'}</span>}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-[#2c3e50] mb-2 block">{(p.equipmentsLabel || t('search.equipments')) as string}</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                    {equipmentList.map(eq => (
                      <button key={eq.id} onClick={() => toggleEquip(eq.id)}
                        className={`p-3 rounded-xl border-2 text-center transition-all ${form.equipments.includes(eq.id) ? 'border-[#1a5f7a] bg-[#1a5f7a]/5' : 'border-[#e0e0e0]'}`}>
                        <eq.icon className={`w-5 h-5 mx-auto mb-1 ${form.equipments.includes(eq.id) ? 'text-[#1a5f7a]' : 'text-[#7f8c8d]'}`} />
                        <span className="text-xs">{(eqLabels as Record<string, string>)[eq.id] || eq.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Photos */}
            {currentStep === 4 && (
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <h2 className="text-xl font-bold text-[#2c3e50] mb-2">{p.photosTitle || 'Photos du bien'}</h2>
                <p className="text-sm text-[#7f8c8d] mb-6">{p.minPhotos || 'Min 1 photo pour MVP, 3 pour V1. Formats: JPG, PNG, WebP. Max 10Mo/photo.'}</p>
                <div
                  onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${dragOver ? 'border-[#1a5f7a] bg-[#1a5f7a]/5' : form.photos.length === 0 ? 'border-[#e0e0e0]' : 'border-[#2ecc71] bg-green-50'}`}
                >
                  <Upload className={`w-12 h-12 mx-auto mb-4 ${form.photos.length > 0 ? 'text-[#2ecc71]' : 'text-[#7f8c8d]'}`} />
                  <p className="text-[#2c3e50] font-medium mb-1">{p.dropPhotos || 'Glissez vos photos ici'}</p>
                  <p className="text-sm text-[#7f8c8d] mb-4">{p.or || 'ou'}</p>
                  <Button variant="outline" className="rounded-xl" onClick={() => {
                    const newPhotos = ['/assets/listing-studio-1.jpg', '/assets/listing-2chambres-1.jpg', '/assets/listing-3chambres-1.jpg'];
                    setForm(prev => ({ ...prev, photos: [...prev.photos, ...newPhotos].slice(0, 20) }));
                  }}>
                    <Camera className="w-4 h-4 mr-2" /> {p.browse || 'Parcourir'}
                  </Button>
                </div>
                {form.photos.length > 0 && (
                  <div className="mt-6">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-sm font-medium">{form.photos.length} {p.photosCount || 'photo(s)'}</p>
                      <button onClick={() => updateForm('photos', [])} className="text-xs text-[#c84b31]">{p.deleteAll || 'Tout supprimer'}</button>
                    </div>
                    <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                      {form.photos.map((photo, i) => (
                        <div key={i} className="relative aspect-square rounded-xl overflow-hidden group">
                          <img src={photo} alt="" className="w-full h-full object-cover" />
                          <button onClick={() => setForm(prev => ({ ...prev, photos: prev.photos.filter((_, pi) => pi !== i) }))} className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <X className="w-3 h-3" />
                          </button>
                          {i === 0 && <span className="absolute bottom-1 left-1 bg-[#1a5f7a] text-white text-[10px] px-1.5 py-0.5 rounded-full">{p.mainPhoto || 'Principale'}</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 5: Price */}
            {currentStep === 5 && (
              <div className="bg-white rounded-2xl p-8 shadow-sm space-y-6">
                <h2 className="text-xl font-bold text-[#2c3e50]">{p.priceTitle || 'Prix et description'}</h2>
                <div>
                  <label className="text-sm font-medium text-[#2c3e50] mb-2 block">{p.priceLabel || 'Prix (FCFA)'}</label>
                  <div className="relative">
                    <input type="number" value={form.price} onChange={e => updateForm('price', e.target.value)} placeholder="Ex: 250000" className="w-full p-3 pl-12 rounded-xl border border-[#e0e0e0] focus:outline-none focus:border-[#1a5f7a]" />
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7f8c8d] font-medium">FCFA</span>
                  </div>
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.negotiable} onChange={e => updateForm('negotiable', e.target.checked)} className="accent-[#1a5f7a] w-5 h-5" />
                  <span className="text-[#2c3e50]">{p.negotiableLabel || 'Prix negociable'}</span>
                </label>
                <div>
                  <label className="text-sm font-medium text-[#2c3e50] mb-2 block">{p.descriptionLabel || 'Description'}</label>
                  <textarea value={form.description} onChange={e => updateForm('description', e.target.value)} placeholder={lang === 'en' ? 'Describe your property in detail (min 100 chars)...' : 'Decrivez votre bien en detail (min 100 caracteres)...'} rows={6} className="w-full p-3 rounded-xl border border-[#e0e0e0] focus:outline-none focus:border-[#1a5f7a] resize-none" />
                  <p className={`text-xs mt-1 ${form.description.length >= 100 ? 'text-[#2ecc71]' : 'text-[#7f8c8d]'}`}>{form.description.length} / 100 {p.minChars || 'caracteres minimum'}</p>
                </div>

                {/* Preview */}
                {form.price && form.description.length >= 100 && (
                  <div className="bg-[#f5f6fa] rounded-xl p-4">
                    <p className="text-sm font-medium text-[#2c3e50] mb-2">{p.preview || 'Apercu'}</p>
                    <div className="bg-white rounded-lg p-4 border border-[#e0e0e0]">
                      <p className="font-bold text-[#1a5f7a]">{Number(form.price).toLocaleString()} FCFA{form.transaction === 'rent' ? `/${p.perMonth || 'mois'}` : ''}</p>
                      <p className="text-sm text-[#2c3e50] mt-1 line-clamp-3">{form.description}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 6: Confirmation */}
            {currentStep === 6 && (
              <div className="bg-white rounded-2xl p-8 shadow-sm space-y-6">
                <h2 className="text-xl font-bold text-[#2c3e50]">{p.confirmTitle || 'Confirmation'}</h2>
                <div className="bg-[#f5f6fa] rounded-xl p-6 space-y-4">
                  <div className="flex gap-4">
                    {form.photos[0] && <img src={form.photos[0]} alt="" className="w-24 h-20 rounded-xl object-cover" />}
                    <div>
                      <p className="font-bold text-[#1a5f7a] text-lg">{Number(form.price).toLocaleString()} FCFA</p>
                      <p className="text-[#2c3e50] font-medium">{propertyTypes.find(pt => pt.id === form.propertyType)?.label} - {cities.find(c => c.id === form.city)?.name}</p>
                      <p className="text-sm text-[#7f8c8d]">{form.neighborhood}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex justify-between"><span className="text-[#7f8c8d]">{(p.transactionLabel || 'Transaction')}:</span><span className="font-medium">{form.transaction === 'rent' ? (p.rent || 'Location') : (p.sale || 'Vente')}</span></div>
                    <div className="flex justify-between"><span className="text-[#7f8c8d]">{(p.bedroomsShort || 'Chambres')}:</span><span className="font-medium">{form.bedrooms}</span></div>
                    <div className="flex justify-between"><span className="text-[#7f8c8d]">{(p.bathroomsShort || 'SDB')}:</span><span className="font-medium">{form.bathrooms}</span></div>
                    <div className="flex justify-between"><span className="text-[#7f8c8d]">{(p.areaShort || 'Superficie')}:</span><span className="font-medium">{form.area}m²</span></div>
                  </div>
                </div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" checked={form.terms} onChange={e => updateForm('terms', e.target.checked)} className="accent-[#1a5f7a] w-5 h-5 mt-0.5" />
                  <span className="text-sm text-[#2c3e50]">{p.confirmDesc || 'Je certifie que les informations fournies sont exactes et que je suis le proprietaire ou mandate par le proprietaire de ce bien.'}</span>
                </label>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <Button variant="outline" onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))} disabled={currentStep === 1} className="rounded-xl">
            <ChevronLeft className="w-4 h-4 mr-2" /> {a.previous || 'Precedent'}
          </Button>
          {currentStep < 6 ? (
            <Button onClick={() => setCurrentStep(prev => prev + 1)} disabled={!canProceed()} className="bg-[#1a5f7a] hover:bg-[#0d3d4d] rounded-xl">
              {a.next || 'Suivant'} <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={!canProceed()} className="bg-[#2ecc71] hover:bg-[#27ae60] rounded-xl">
              <Check className="w-4 h-4 mr-2" /> {p.submit || 'Publier l\'annonce'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
