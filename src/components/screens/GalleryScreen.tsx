import React, { useMemo, useState } from 'react';
import { Camera, ChevronRight, Crown, Palette, Sparkles, User } from 'lucide-react';
import { GALLERY_PHOTOS, type ScreenId } from '../../data/coutureData';
import { BottomNav, LaurelSide, SafeImage, ScreenHeader } from '../CoutureChrome';

interface GalleryScreenProps {
  unreadCount: number;
  onOpenMenu: () => void;
  onOpenPhoto: (image: string, title: string, subtitle?: string) => void;
  onNavigate: (screen: ScreenId) => void;
  onOpenNotifications: () => void;
}

const FILTERS: {
  id: 'All' | 'Fashion' | 'Models' | 'Designers' | 'Events';
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'All', label: 'All', icon: Crown },
  { id: 'Fashion', label: 'Fashion', icon: Sparkles },
  { id: 'Models', label: 'Models', icon: User },
  { id: 'Designers', label: 'Designers', icon: Palette },
  { id: 'Events', label: 'Events', icon: Camera },
];

export function GalleryScreen({
  unreadCount,
  onOpenMenu,
  onOpenPhoto,
  onNavigate,
  onOpenNotifications,
}: GalleryScreenProps) {
  const [active, setActive] = useState<'All' | 'Fashion' | 'Models' | 'Designers' | 'Events'>('All');
  const [expanded, setExpanded] = useState(false);

  const photos = useMemo(() => {
    const base = active === 'All' ? GALLERY_PHOTOS : GALLERY_PHOTOS.filter((g) => g.category === active);
    if (!expanded || active !== 'All') return base;
    return [
      ...base,
      {
        id: 'g-ex-1',
        title: 'Tiara Backstage Portrait',
        category: 'Models' as const,
        image: '/assets/extracted/profile-gal-1.jpg',
        date: '26 Apr 2026',
        photographer: 'Couture Archive',
      },
      {
        id: 'g-ex-2',
        title: 'Champagne Gown Movement',
        category: 'Fashion' as const,
        image: '/assets/extracted/profile-gal-2.jpg',
        date: '25 Apr 2026',
        photographer: 'Runway Lens',
      },
      {
        id: 'g-ex-3',
        title: 'Evening Editorial Close-up',
        category: 'Models' as const,
        image: '/assets/extracted/profile-gal-3.jpg',
        date: '25 Apr 2026',
        photographer: 'Studio Noir',
      },
    ];
  }, [active, expanded]);

  return (
    <div className="min-h-full flex flex-col luxury-stage-bg gold-ribbon-wave screen-enter">
      <ScreenHeader
        mode="menu"
        compactBrand={true}
        unreadCount={unreadCount}
        onMenu={onOpenMenu}
        onBack={() => {}}
        onOpenNotifications={onOpenNotifications}
      />

      {/* Gallery Title */}
      <div className="relative px-3 pt-1 pb-2 flex items-center justify-between gap-2">
        <SafeImage
          src="/assets/extracted/hero-queen-gallery.jpg"
          alt="Couture Gallery Muse"
          className="hidden sm:block w-24 h-28 object-cover object-top rounded-2xl mask-fade-edges shrink-0"
        />
        <div className="flex-1 text-center">
          <div className="inline-flex items-center justify-center gap-2">
            <LaurelSide className="w-5 h-10" />
            <h1 className="gold-text-script text-[52px] sm:text-[60px] leading-[1.15] py-1 px-2">Gallery</h1>
            <LaurelSide flip className="w-5 h-10" />
          </div>
          <p className="text-[13.5px] italic text-[#fff2cc] font-serif">
            Moments That Inspire
          </p>
        </div>
        <SafeImage
          src="/assets/extracted/hero-trophy-jury.jpg"
          alt="Golden Trophy"
          className="hidden sm:block w-20 h-28 object-contain mask-fade-edges shrink-0"
        />
      </div>

      {/* Category Filter Pills */}
      <div className="px-3.5 pb-3 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2 min-w-max justify-start sm:justify-center sm:mx-auto">
          {FILTERS.map(({ id, label, icon: Icon }) => {
            const isActive = active === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActive(id)}
                className={`min-h-[42px] px-4 py-2 rounded-full text-[12px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-all active:scale-95 ${
                  isActive ? 'gold-btn' : 'gold-outline-btn text-[#fff2cc]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3x2 Gallery Grid */}
      <div className="px-3 grid grid-cols-2 sm:grid-cols-3 gap-2.5 flex-1 content-start">
        {photos.map((photo) => (
          <button
            key={photo.id}
            type="button"
            onClick={() =>
              onOpenPhoto(photo.image, photo.title, `${photo.category} · ${photo.date} · ${photo.photographer}`)
            }
            className="gold-card rounded-[16px] overflow-hidden aspect-[4/4.2] relative group cursor-pointer"
          >
            <SafeImage
              src={photo.image}
              alt={photo.title}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/85 via-black/40 to-transparent text-left opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="text-[11px] font-bold text-[#fff4d4] truncate">{photo.title}</p>
              <p className="text-[9.5px] text-[#f5cf6e]">{photo.date}</p>
            </div>
          </button>
        ))}
      </div>

      {/* View More */}
      <div className="py-4 flex justify-center">
        <button
          type="button"
          onClick={() => {
            setActive('All');
            setExpanded((e) => !e);
          }}
          className="gold-outline-btn rounded-full px-8 py-2.5 text-[14px] font-bold inline-flex items-center gap-2 cursor-pointer"
        >
          {expanded ? 'Show Less' : 'View More'}
          <ChevronRight className="w-4 h-4 text-[#f5cf6e]" />
        </button>
      </div>

      <BottomNav active="gallery" variant="media" onNavigate={onNavigate} />
    </div>
  );
}
