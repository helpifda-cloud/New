import React, { useState } from 'react';
import { Award, Check, Heart, Mail, MapPin, Ruler, Share2, Star, User } from 'lucide-react';
import type { Participant, ScreenId } from '../../data/coutureData';
import { SafeImage, ScreenHeader } from '../CoutureChrome';

interface ProfileScreenProps {
  participant: Participant;
  liked: boolean;
  voted: boolean;
  unreadCount: number;
  onBack: () => void;
  onToggleLike: (id: string) => void;
  onVote: (id: string) => void;
  onShare: (participant: Participant) => void;
  onOpenCertificate: (participant: Participant) => void;
  onOpenPhoto: (image: string, title: string) => void;
  onNavigate: (screen: ScreenId) => void;
  onOpenNotifications: () => void;
}

export function ProfileScreen({
  participant,
  liked,
  voted,
  unreadCount,
  onBack,
  onToggleLike,
  onVote,
  onShare,
  onOpenCertificate,
  onOpenPhoto,
  onOpenNotifications,
}: ProfileScreenProps) {
  const [pulseVote, setPulseVote] = useState(false);

  const heroImage =
    participant.id === 'selina' ? '/assets/extracted/profile-selina-hero.jpg' : participant.image;

  const handleVote = () => {
    onVote(participant.id);
    setPulseVote(true);
    setTimeout(() => setPulseVote(false), 380);
  };

  return (
    <div className="min-h-full flex flex-col luxury-stage-bg gold-ribbon-wave screen-enter pb-5">
      <ScreenHeader
        mode="back"
        compactBrand={true}
        unreadCount={unreadCount}
        onMenu={() => {}}
        onBack={onBack}
        onOpenNotifications={onOpenNotifications}
      />

      {/* Section Title */}
      <div className="flex items-center justify-center gap-2.5 px-4 pt-2 pb-3">
        <div className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#f3c861]" />
        <div className="w-1.5 h-1.5 rotate-45 bg-[#f5cf6e]" />
        <h1
          className="gold-text text-[21px] sm:text-[25px] font-bold tracking-[0.04em] whitespace-nowrap"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Participant Profile
        </h1>
        <div className="w-1.5 h-1.5 rotate-45 bg-[#f5cf6e]" />
        <div className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#f3c861]" />
      </div>

      {/* Main Arched Portrait + Details */}
      <div className="px-3.5 grid grid-cols-12 gap-3 items-center">
        <div className="col-span-6 relative">
          <div className="relative rounded-tl-[26px] rounded-tr-[110px] rounded-br-[110px] rounded-bl-[26px] p-[2.5px] bg-gradient-to-b from-[#fff2bd] via-[#e2aa3d] to-[#9b6a15] shadow-[0_0_26px_rgba(243,200,97,0.3)] overflow-hidden">
            <SafeImage
              src={heroImage}
              alt={participant.name}
              className="w-full h-[265px] sm:h-[310px] object-cover object-top rounded-tl-[24px] rounded-tr-[108px] rounded-br-[108px] rounded-bl-[24px]"
            />
          </div>
        </div>

        <div className="col-span-6 flex flex-col items-start">
          <h2 className="text-[26px] sm:text-[32px] font-bold text-[#fff8ea] leading-[1.06] font-serif">
            {participant.name}
          </h2>
          <div className="w-full flex items-center gap-1.5 my-2">
            <div className="flex-1 h-[1px] bg-gradient-to-r from-[#f3c861] to-[#f3c861]/30" />
            <div className="w-2.5 h-2.5 rotate-45 border border-[#f5cf6e] bg-[#1a1103]" />
            <div className="flex-1 h-[1px] bg-gradient-to-l from-[#f3c861] to-[#f3c861]/30" />
          </div>

          <span className="inline-block px-5 py-1 rounded-full gold-outline-btn text-[12.5px] font-semibold text-[#fce597] mb-3">
            {participant.category}
          </span>

          <ul className="space-y-2 text-[12px] sm:text-[13px] text-[#fff2d4] w-full">
            <li className="flex items-center gap-2">
              <User className="w-4 h-4 text-[#f5cf6e] shrink-0" />
              <span className="tabular-nums">Age : {participant.age}</span>
            </li>
            <li className="flex items-center gap-2">
              <Ruler className="w-4 h-4 text-[#f5cf6e] shrink-0" />
              <span className="tabular-nums">Height : {participant.height}</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#f5cf6e] shrink-0" />
              <span className="truncate">{participant.city}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#f5cf6e] shrink-0" />
              <span className="truncate">{participant.email}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Quote */}
      <div className="px-5 pt-4 pb-3 text-center">
        <p className="text-[13.5px] italic text-[#fceec4] font-serif leading-relaxed">
          <span className="text-[#f5cf6e] text-xl font-bold mr-1">&ldquo;</span>
          {participant.quote}
          <span className="text-[#f5cf6e] text-xl font-bold ml-1">&rdquo;</span>
        </p>
      </div>

      {/* About Me Card */}
      <div className="px-3.5 relative mt-2">
        <div className="relative gold-card rounded-[26px] pt-6 pb-4 px-5 text-center">
          <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-6 py-1 rounded-full gold-outline-btn text-[14px] font-bold text-[#fce597] font-serif whitespace-nowrap">
            About Me
          </span>
          <p className="text-[13px] sm:text-[14px] text-[#fff6df] leading-relaxed">{participant.about}</p>
          <button
            type="button"
            onClick={() => onOpenCertificate(participant)}
            className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#f5cf6e] hover:text-[#fff2be] underline underline-offset-4 cursor-pointer"
          >
            <Award className="w-3.5 h-3.5" />
            View Participation Certificate ({participant.certId})
          </button>
        </div>
      </div>

      {/* Mini Gallery */}
      <div className="px-3.5 mt-5">
        <div className="flex justify-center mb-3">
          <span className="px-7 py-1 rounded-full gold-outline-btn text-[14px] font-bold text-[#fce597] font-serif">
            Gallery
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {participant.gallery.map((img, i) => (
            <button
              key={`${participant.id}-gal-${i}`}
              type="button"
              onClick={() => onOpenPhoto(img, `${participant.name} — Look ${i + 1}`)}
              className="gold-card rounded-[14px] overflow-hidden aspect-[4/3.6] cursor-pointer group"
            >
              <SafeImage
                src={img}
                alt={`${participant.name} gallery ${i + 1}`}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Bottom 3 Action Pills: Like · Vote · Share */}
      <div className="px-3.5 mt-5 grid grid-cols-3 gap-2.5">
        <button
          type="button"
          onClick={() => onToggleLike(participant.id)}
          className={`rounded-full py-3 px-3 flex items-center justify-center gap-2 text-[13.5px] font-bold cursor-pointer transition-all ${
            liked ? 'gold-btn' : 'gold-outline-btn'
          }`}
        >
          <Heart className={`w-4.5 h-4.5 ${liked ? 'fill-[#160e02]' : 'fill-[#fce597] text-[#fce597]'}`} />
          <span>{liked ? 'Liked' : 'Like'}</span>
        </button>

        <button
          type="button"
          onClick={handleVote}
          className={`rounded-full py-3 px-3 flex items-center justify-center gap-2 text-[13.5px] font-bold cursor-pointer transition-all ${
            voted ? 'gold-btn' : 'gold-outline-btn'
          } ${pulseVote ? 'scale-105' : ''}`}
        >
          {voted ? (
            <>
              <Check className="w-4.5 h-4.5" strokeWidth={2.8} />
              <span>Voted</span>
            </>
          ) : (
            <>
              <Star className="w-4.5 h-4.5 fill-[#fce597] text-[#fce597]" />
              <span>Vote</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => onShare(participant)}
          className="gold-outline-btn rounded-full py-3 px-3 flex items-center justify-center gap-2 text-[13.5px] font-bold cursor-pointer"
        >
          <Share2 className="w-4.5 h-4.5 text-[#fce597]" />
          <span>Share</span>
        </button>
      </div>
    </div>
  );
}
