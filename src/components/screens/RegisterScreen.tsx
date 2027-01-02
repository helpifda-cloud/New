import React, { useRef, useState } from 'react';
import {
  Briefcase,
  CalendarDays,
  Camera,
  Check,
  CheckCircle2,
  CreditCard,
  Crown,
  Film,
  Globe,
  ImagePlus,
  Instagram,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Mic,
  MoreHorizontal,
  Palette,
  Phone,
  Ruler,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  Upload,
  User,
  Video,
  X,
} from 'lucide-react';
import {
  DEFAULT_REGISTRATION_FEES,
  type ProfileFrameId,
  type ScreenId,
} from '../../data/coutureData';
import { extractVideoMeta, saveVideoBlob } from '../../utils/videoStore';
import { BrandLockup, SafeImage } from '../CoutureChrome';
import { ProfilePhotoFrame } from '../ProfilePhotoFrame';

export interface RegistrationPayload {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  age: string;
  height: string;
  gender: string;
  category: string;
  categoryDetails: Record<string, string>;
  message: string;
  paymentMethod: string;
  feePaid: number;
  certId: string;
  photoUrl?: string;
  galleryUrls?: string[];
  videoUrl?: string;
  videoBlobKey?: string;
  videoName?: string;
  videoThumbnail?: string;
  videoDuration?: string;
}

interface RegisterScreenProps {
  activeFrameId: ProfileFrameId;
  customFramePng?: string | null;
  registrationFees?: Record<string, number>;
  onBack: () => void;
  onComplete: (payload: RegistrationPayload) => void;
  onNavigate: (screen: ScreenId) => void;
}

const CATEGORIES = [
  { id: 'Model', label: 'Model', icon: Crown },
  { id: 'Fashion Designer', label: 'Fashion Designer', icon: Scissors },
  { id: 'Fashion', label: 'Fashion', icon: Sparkles },
  { id: 'Talent', label: 'Talent', icon: Mic },
  { id: 'Others', label: 'Others', icon: MoreHorizontal },
];

const PAYMENT_METHODS = [
  { id: 'Razorpay', label: 'Razorpay', bg: 'bg-[#0b2a5b] text-white' },
  { id: 'UPI', label: 'UPI', bg: 'bg-[#1a1a1a] text-white' },
  { id: 'PhonePe', label: 'PhonePe', bg: 'bg-[#4b2389] text-white' },
  { id: 'Paytm', label: 'Paytm', bg: 'bg-[#0b3e7c] text-[#5ce1ff]' },
  { id: 'VISA', label: 'VISA', bg: 'bg-[#122666] text-white' },
  { id: 'Mastercard', label: 'Master', bg: 'bg-[#1b1210] text-[#ffaa33]' },
  { id: 'PayPal', label: 'PayPal', bg: 'bg-[#0b2957] text-[#7cc6ff]' },
];

interface DynamicFieldConfig {
  key: string;
  label: string;
  placeholder: string;
  type: 'text' | 'select' | 'number';
  options?: string[];
  required?: boolean;
  halfWidth?: boolean;
}

interface CategoryFormConfig {
  heading: string;
  subtitle: string;
  videoLabel: string;
  videoHint: string;
  fields: DynamicFieldConfig[];
}

const CATEGORY_FORM_CONFIGS: Record<string, CategoryFormConfig> = {
  Model: {
    heading: 'Model Portfolio & Runway Details',
    subtitle: 'Fill in your runway measurements, walk experience, and audition walk video.',
    videoLabel: 'Runway Walk / Intro Video',
    videoHint: 'Upload a short 9:16 vertical ramp walk or introduction video (MP4/MOV/WEBM).',
    fields: [
      {
        key: 'Measurements (B-W-H)',
        label: 'Measurements (Bust-Waist-Hips)',
        placeholder: 'e.g. 34-26-36 inches',
        type: 'text',
        required: true,
        halfWidth: true,
      },
      {
        key: 'Shoe Size',
        label: 'Shoe Size (UK/IND)',
        placeholder: 'e.g. UK 6 / 8',
        type: 'text',
        halfWidth: true,
      },
      {
        key: 'Experience Level',
        label: 'Modeling Experience *',
        placeholder: 'Select Experience',
        type: 'select',
        options: ['Fresher (Debut)', '1–2 Years (Emerging)', '3–5 Years (Experienced)', '5+ Years (Professional)'],
        required: true,
        halfWidth: true,
      },
      {
        key: 'Walk Specialization',
        label: 'Runway Specialization *',
        placeholder: 'Select Walk Style',
        type: 'select',
        options: ['High Fashion / Couture', 'Bridal Runway', 'Commercial / Editorial', 'Fitness / Swimwear', 'Indo-Western'],
        required: true,
        halfWidth: true,
      },
      {
        key: 'Instagram / Portfolio',
        label: 'Instagram / Portfolio Link',
        placeholder: '@yourhandle or portfolio URL',
        type: 'text',
      },
    ],
  },
  'Fashion Designer': {
    heading: 'Designer Label & Collection Details',
    subtitle: 'Tell our jury about your label, collection concept, and showcase reel.',
    videoLabel: 'Collection Teaser / Studio Video',
    videoHint: 'Upload a short preview of your garments, sketches, or studio showcase.',
    fields: [
      {
        key: 'Brand / Label Name',
        label: 'Brand / Label Name *',
        placeholder: 'e.g. Atelier Aarav',
        type: 'text',
        required: true,
        halfWidth: true,
      },
      {
        key: 'Collection Title',
        label: 'Collection Name / Theme *',
        placeholder: 'e.g. Royal Velvet 2026',
        type: 'text',
        required: true,
        halfWidth: true,
      },
      {
        key: 'Number of Looks',
        label: 'Number of Garments / Looks *',
        placeholder: 'Select Look Count',
        type: 'select',
        options: ['4–6 Looks (Capsule)', '8–10 Looks (Standard)', '12–15 Looks (Designer Slot)', '16+ Looks (Grand Finale)'],
        required: true,
        halfWidth: true,
      },
      {
        key: 'Design Niche',
        label: 'Design Specialization *',
        placeholder: 'Select Niche',
        type: 'select',
        options: ['Haute Couture', 'Bridal & Festive', 'Indo-Western', 'Menswear Bespoke', 'Streetwear / Avant-Garde', 'Sustainable Luxury'],
        required: true,
        halfWidth: true,
      },
      {
        key: 'Years of Experience',
        label: 'Years in Fashion Design',
        placeholder: 'e.g. 3 years',
        type: 'text',
        halfWidth: true,
      },
      {
        key: 'Website / Instagram',
        label: 'Website or Instagram Handle',
        placeholder: '@labelname or https://...',
        type: 'text',
        halfWidth: true,
      },
    ],
  },
  Fashion: {
    heading: 'Fashion Creator & Stylist Details',
    subtitle: 'Customize your submission for styling, makeup artistry, blogging, or fashion influence.',
    videoLabel: 'Styling / Fashion Reel Video',
    videoHint: 'Upload your vertical 9:16 fashion reel, transition, or styling showcase.',
    fields: [
      {
        key: 'Sub-Role',
        label: 'Fashion Role *',
        placeholder: 'Select Your Role',
        type: 'select',
        options: ['Fashion Influencer', 'Celebrity Stylist', 'Makeup & Hair Artist', 'Fashion Blogger', 'Editorial Muse', 'Wardrobe Curator'],
        required: true,
        halfWidth: true,
      },
      {
        key: 'Style Niche',
        label: 'Signature Aesthetic / Niche *',
        placeholder: 'e.g. Luxury Ethnic, Street Chic',
        type: 'text',
        required: true,
        halfWidth: true,
      },
      {
        key: 'Social Handle',
        label: 'Primary Instagram / YouTube Handle *',
        placeholder: '@yourfashionpage',
        type: 'text',
        required: true,
        halfWidth: true,
      },
      {
        key: 'Follower Reach',
        label: 'Audience / Follower Count',
        placeholder: 'Select Range',
        type: 'select',
        options: ['Under 5K', '5K – 25K', '25K – 100K', '100K – 500K', '500K+'],
        halfWidth: true,
      },
      {
        key: 'Brand Collaborations',
        label: 'Previous Brands / Events (Optional)',
        placeholder: 'List recent collaborations or shoots',
        type: 'text',
      },
    ],
  },
  Talent: {
    heading: 'Talent Act & Audition Details',
    subtitle: 'Share your performance category, stage setup needs, and upload your audition video.',
    videoLabel: 'Audition Performance Video',
    videoHint: 'Upload a short clip of your singing, dance, acting, or stage performance.',
    fields: [
      {
        key: 'Talent Discipline',
        label: 'Talent Category *',
        placeholder: 'Select Talent',
        type: 'select',
        options: ['Singer / Vocalist', 'Dancer / Choreographer', 'Actor / Performer', 'Anchor / Show Host', 'Musician / DJ', 'Special Stage Act'],
        required: true,
        halfWidth: true,
      },
      {
        key: 'Stage Act Title',
        label: 'Performance / Act Title *',
        placeholder: 'e.g. Sufi Fusion Medley',
        type: 'text',
        required: true,
        halfWidth: true,
      },
      {
        key: 'Performance Duration',
        label: 'Act Duration *',
        placeholder: 'Select Duration',
        type: 'select',
        options: ['1–2 Minutes', '2–3 Minutes', '4–5 Minutes', '6+ Minutes'],
        required: true,
        halfWidth: true,
      },
      {
        key: 'Stage Requirement',
        label: 'Mic / Audio / Lighting Needs',
        placeholder: 'e.g. Cordless Mic, Track Playback',
        type: 'text',
        halfWidth: true,
      },
      {
        key: 'Past Shows / Awards',
        label: 'Previous Stage Shows / Awards',
        placeholder: 'Mention notable performances or competitions',
        type: 'text',
      },
    ],
  },
  Others: {
    heading: 'Partner, Media & Special Role Details',
    subtitle: 'Register as photography, backstage crew, choreography, media press, or sponsor partner.',
    videoLabel: 'Showreel / Intro Video',
    videoHint: 'Optionally upload a short portfolio reel or introduction clip.',
    fields: [
      {
        key: 'Specific Role',
        label: 'Specify Your Role *',
        placeholder: 'Select Role',
        type: 'select',
        options: ['Fashion Photographer', 'Videographer / Reel Creator', 'Runway Choreographer', 'Media / Press Partner', 'Brand Sponsor / Exhibitor', 'Backstage Crew / Volunteer', 'Other'],
        required: true,
        halfWidth: true,
      },
      {
        key: 'Organization / Studio',
        label: 'Organization / Studio Name',
        placeholder: 'e.g. Lumiere Studio',
        type: 'text',
        halfWidth: true,
      },
      {
        key: 'Experience Years',
        label: 'Years in Industry',
        placeholder: 'e.g. 4 years',
        type: 'text',
        halfWidth: true,
      },
      {
        key: 'Work Portfolio Link',
        label: 'Portfolio / Website / Instagram',
        placeholder: 'https://... or @handle',
        type: 'text',
        halfWidth: true,
      },
      {
        key: 'Participation Scope',
        label: 'How would you like to collaborate?',
        placeholder: 'Briefly describe your services or interest',
        type: 'text',
      },
    ],
  },
};

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result);
      else reject(new Error('Invalid image'));
    };
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.readAsDataURL(file);
  });
}

export function RegisterScreen({
  activeFrameId,
  customFramePng,
  registrationFees = DEFAULT_REGISTRATION_FEES,
  onBack,
  onComplete,
}: RegisterScreenProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [age, setAge] = useState('');
  const [height, setHeight] = useState('');
  const [gender, setGender] = useState('');
  const [category, setCategory] = useState('Model');
  const [categoryDetailsByTab, setCategoryDetailsByTab] = useState<
    Record<string, Record<string, string>>
  >({});
  const [message, setMessage] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Razorpay');
  const [photoUrl, setPhotoUrl] = useState<string>('');
  const [galleryUrls, setGalleryUrls] = useState<string[]>([]);

  // Category / Audition Video upload state
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoPreviewUrl, setVideoPreviewUrl] = useState<string>('');
  const [videoName, setVideoName] = useState<string>('');
  const [videoThumb, setVideoThumb] = useState<string>('');
  const [videoDuration, setVideoDuration] = useState<string>('00:15');
  const [videoLoading, setVideoLoading] = useState(false);

  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);

  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);
  const videoInputRef = useRef<HTMLInputElement | null>(null);

  const selectedFee = registrationFees[category] ?? DEFAULT_REGISTRATION_FEES[category] ?? 1000;
  const activeCategoryConfig = CATEGORY_FORM_CONFIGS[category] || CATEGORY_FORM_CONFIGS.Model;
  const activeCategoryValues = categoryDetailsByTab[category] || {};

  const setCategoryField = (key: string, value: string) => {
    setCategoryDetailsByTab((prev) => ({
      ...prev,
      [category]: {
        ...(prev[category] || {}),
        [key]: value,
      },
    }));
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (JPG, PNG, or WEBP).');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setError('Photo size must be under 4 MB.');
      return;
    }
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setPhotoUrl(dataUrl);
      setError('');
    } catch {
      setError('Could not load the selected photo. Please try another.');
    }
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;

    const remainingSlots = Math.max(0, 4 - galleryUrls.length);
    if (remainingSlots === 0) {
      setError('Maximum 4 portfolio gallery photos allowed.');
      return;
    }

    const toProcess = files.slice(0, remainingSlots);
    const loaded: string[] = [];

    for (const file of toProcess) {
      if (!file.type.startsWith('image/')) {
        setError('Only JPG, PNG, or WEBP images can be added to your portfolio.');
        continue;
      }
      if (file.size > 4 * 1024 * 1024) {
        setError('Each portfolio photo must be under 4 MB.');
        continue;
      }
      try {
        loaded.push(await readFileAsDataUrl(file));
      } catch {
        // Ignore single file error
      }
    }

    if (loaded.length > 0) {
      setGalleryUrls((prev) => [...prev, ...loaded].slice(0, 4));
      setError('');
    }
  };

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      setError('Please select a valid video file (MP4, MOV, or WEBM).');
      return;
    }
    if (file.size > 60 * 1024 * 1024) {
      setError('Video size must be under 60 MB.');
      return;
    }
    setVideoLoading(true);
    setError('');
    try {
      const meta = await extractVideoMeta(file);
      if (videoPreviewUrl) URL.revokeObjectURL(videoPreviewUrl);
      setVideoFile(file);
      setVideoPreviewUrl(meta.objectUrl);
      setVideoName(file.name);
      setVideoThumb(meta.thumbnail);
      setVideoDuration(meta.duration);
    } catch {
      setError('Could not read the selected video. Please try another MP4/WEBM file.');
    } finally {
      setVideoLoading(false);
    }
  };

  const handleRemoveVideo = () => {
    if (videoPreviewUrl) URL.revokeObjectURL(videoPreviewUrl);
    setVideoFile(null);
    setVideoPreviewUrl('');
    setVideoName('');
    setVideoThumb('');
    setVideoDuration('00:15');
  };

  const removeGalleryPhoto = (index: number) => {
    setGalleryUrls((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !city.trim() || !age || !gender) {
      setError('Please fill in all required Personal Details fields marked with *.');
      return;
    }

    // Validate required category-specific fields
    for (const field of activeCategoryConfig.fields) {
      if (field.required && !activeCategoryValues[field.key]?.trim()) {
        setError(`Please fill in "${field.label.replace(' *', '')}" for the ${category} category.`);
        return;
      }
    }

    setError('');
    setProcessing(true);

    let videoBlobKey: string | undefined;
    if (videoFile) {
      videoBlobKey = `reg-video-${Date.now()}`;
      await saveVideoBlob(videoBlobKey, videoFile);
    }

    const cleanedCategoryDetails: Record<string, string> = {};
    for (const [k, v] of Object.entries(activeCategoryValues)) {
      if (v && v.trim()) cleanedCategoryDetails[k] = v.trim();
    }

    window.setTimeout(() => {
      setProcessing(false);
      const certId = `CD-2026-${String(Math.floor(100 + Math.random() * 899))}`;
      onComplete({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        city: city.trim(),
        age,
        height: height.trim() || '5.7 ft',
        gender,
        category,
        categoryDetails: cleanedCategoryDetails,
        message: message.trim(),
        paymentMethod,
        feePaid: selectedFee,
        certId,
        photoUrl: photoUrl || galleryUrls[0] || undefined,
        galleryUrls,
        videoUrl: videoPreviewUrl || undefined,
        videoBlobKey,
        videoName: videoName || undefined,
        videoThumbnail: videoThumb || undefined,
        videoDuration: videoFile ? videoDuration : undefined,
      });
    }, 700);
  };

  return (
    <div className="min-h-full flex flex-col luxury-stage-bg gold-ribbon-wave screen-enter pb-6">
      <input
        ref={photoInputRef}
        type="file"
        accept="image/*"
        onChange={handlePhotoUpload}
        className="hidden"
      />
      <input
        ref={galleryInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleGalleryUpload}
        className="hidden"
      />
      <input
        ref={videoInputRef}
        type="file"
        accept="video/mp4,video/webm,video/quicktime,video/*"
        onChange={handleVideoUpload}
        className="hidden"
      />

      {/* Top Bar */}
      <div className="fixed lg:sticky top-0 left-0 right-0 z-40 flex items-center justify-between px-3.5 safe-pt pb-2.5 bg-[#061630] border-b border-[#f3c861]/35 shadow-[0_8px_24px_rgba(2,10,26,0.62)] min-h-[72px]">
        <button
          type="button"
          onClick={onBack}
          className="gold-outline-btn rounded-full px-4 min-h-[42px] text-[13px] font-semibold cursor-pointer active:scale-95 shrink-0"
        >
          ← Back
        </button>
        <BrandLockup compact />
        <div className="w-[72px] shrink-0" />
      </div>
      <div className="header-spacer shrink-0" aria-hidden="true" />

      {/* Main Split Header & Form */}
      <div className="px-3 pt-3 grid grid-cols-1 sm:grid-cols-12 gap-3 items-start flex-1">
        {/* Left Visual Column (desktop/tablet) */}
        <div className="hidden sm:flex sm:col-span-4 flex-col items-center text-center pt-2 sticky top-20">
          <SafeImage
            src="/assets/extracted/hero-queen-register.jpg"
            alt="Couture D'Or Ambassador"
            className="w-full max-h-[300px] object-cover object-top rounded-3xl mask-fade-edges"
          />
          <p className="gold-text-script text-[32px] leading-[0.95] text-center mt-2">
            Dream · Design · Shine
          </p>
          <div className="mt-3 flex flex-col items-center">
            <SafeImage
              src="/assets/extracted/cert-seal.jpg"
              alt="Couture D'Or Seal"
              className="w-20 h-20 object-contain rounded-full"
            />
          </div>
        </div>

        {/* Right Form Column */}
        <form onSubmit={handleSubmit} className="sm:col-span-8 flex flex-col gap-3">
          <div className="text-center pt-1 pb-1">
            <h1 className="gold-text-script text-[42px] sm:text-[48px] leading-[1.15] py-1 px-2">
              Registration Form
            </h1>
            <p className="text-[13px] italic text-[#fff2cc] font-serif">
              Select your category — the form adapts automatically to your role
            </p>
          </div>

          <div className="gold-card-glow rounded-[22px] p-3.5 sm:p-4 space-y-4">
            {/* Step 1: Select Category (Drives dynamic form fields below!) */}
            <div>
              <div className="inline-flex items-center gap-1.5 gold-btn rounded-full px-4 py-1 text-[12px] font-bold mb-2.5">
                <Star className="w-3.5 h-3.5 fill-[#160e02]" />
                1. Choose Your Category *
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {CATEGORIES.map(({ id, label, icon: Icon }) => {
                  const active = category === id;
                  const catFee = registrationFees[id] ?? DEFAULT_REGISTRATION_FEES[id] ?? 1000;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setCategory(id);
                        setError('');
                      }}
                      className={`relative rounded-xl px-2 py-2.5 min-h-[76px] flex flex-col items-center justify-center text-center gap-1 cursor-pointer transition-all active:scale-95 ${
                        active
                          ? 'gold-btn shadow-[0_0_16px_rgba(243,200,97,0.5)]'
                          : 'gold-card text-[#fff1c9] hover:border-[#f3c861]'
                      }`}
                    >
                      {active && (
                        <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#160e02] text-[#ffe599] flex items-center justify-center">
                          <Check className="w-2.5 h-2.5" strokeWidth={3} />
                        </span>
                      )}
                      <Icon className="w-4.5 h-4.5" />
                      <span className="text-[11px] font-bold leading-tight">{label}</span>
                      <span
                        className={`text-[10px] font-extrabold tabular-nums ${
                          active ? 'text-[#160e02]' : 'text-[#ffe599]'
                        }`}
                      >
                        ₹{catFee.toLocaleString('en-IN')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Main Profile & Certificate Photo Upload */}
            <div className="gold-card rounded-2xl p-3.5 flex flex-col sm:flex-row items-center gap-4">
              <div className="w-[120px] h-[146px] shrink-0">
                {photoUrl ? (
                  <ProfilePhotoFrame
                    src={photoUrl}
                    alt="Uploaded participant photo"
                    frameId={activeFrameId}
                    customFramePng={customFramePng}
                    className="w-full h-full"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => photoInputRef.current?.click()}
                    className="w-full h-full rounded-[14px] border-2 border-dashed border-[#f3c861]/75 bg-[#071c3d] flex flex-col items-center justify-center gap-2 text-[#fce597] hover:border-[#fff0ba] active:scale-95 transition-all cursor-pointer"
                  >
                    <Camera className="w-7 h-7 text-[#f5cf6e]" />
                    <span className="text-[11px] font-bold text-center px-2 leading-tight">
                      Main Photo
                    </span>
                  </button>
                )}
              </div>

              <div className="flex-1 text-center sm:text-left min-w-0">
                <div className="inline-flex items-center gap-1.5 gold-btn rounded-full px-3.5 py-1 text-[11px] font-bold mb-1.5">
                  <Camera className="w-3.5 h-3.5" />
                  Profile &amp; Certificate Photo
                </div>
                <p className="text-[12px] text-[#f2dfb0] leading-snug">
                  Upload your main portrait photo for your official {category} profile and participation certificate.
                </p>
                <div className="mt-2.5 flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <button
                    type="button"
                    onClick={() => photoInputRef.current?.click()}
                    className="min-h-[40px] gold-outline-btn rounded-full px-4 py-1.5 text-[12px] font-bold inline-flex items-center gap-1.5 cursor-pointer active:scale-95"
                  >
                    <Upload className="w-3.5 h-3.5 text-[#f5cf6e]" />
                    {photoUrl ? 'Change Photo' : 'Upload Main Photo'}
                  </button>
                  {photoUrl && (
                    <button
                      type="button"
                      onClick={() => setPhotoUrl('')}
                      className="min-h-[40px] rounded-full border border-red-500/50 bg-red-950/40 px-3.5 py-1.5 text-[12px] font-semibold text-red-200 inline-flex items-center gap-1.5 cursor-pointer active:scale-95"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Step 3: Personal Details */}
            <div>
              <div className="inline-flex items-center gap-2 gold-btn rounded-full px-4 py-1 text-[12px] font-bold mb-2.5">
                <User className="w-3.5 h-3.5" />
                2. Personal Details *
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <label className="gold-card rounded-xl px-3 py-2 flex items-center gap-2.5 focus-within:border-[#fff0ba]">
                  <User className="w-4 h-4 text-[#f5cf6e] shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-[10.5px] font-bold text-[#fce597]">Full Name *</div>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full bg-transparent text-[13px] text-white placeholder:text-[#a8956a] focus:outline-none"
                    />
                  </div>
                </label>

                <label className="gold-card rounded-xl px-3 py-2 flex items-center gap-2.5 focus-within:border-[#fff0ba]">
                  <Mail className="w-4 h-4 text-[#f5cf6e] shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-[10.5px] font-bold text-[#fce597]">Email Address *</div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="w-full bg-transparent text-[13px] text-white placeholder:text-[#a8956a] focus:outline-none"
                    />
                  </div>
                </label>

                <label className="gold-card rounded-xl px-3 py-2 flex items-center gap-2.5 focus-within:border-[#fff0ba]">
                  <Phone className="w-4 h-4 text-[#f5cf6e] shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-[10.5px] font-bold text-[#fce597]">Phone Number *</div>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Enter your mobile number"
                      className="w-full bg-transparent text-[13px] text-white placeholder:text-[#a8956a] focus:outline-none tabular-nums"
                    />
                  </div>
                </label>

                <label className="gold-card rounded-xl px-3 py-2 flex items-center gap-2.5 focus-within:border-[#fff0ba]">
                  <MapPin className="w-4 h-4 text-[#f5cf6e] shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-[10.5px] font-bold text-[#fce597]">City / Location *</div>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. New Delhi, India"
                      className="w-full bg-transparent text-[13px] text-white placeholder:text-[#a8956a] focus:outline-none"
                    />
                  </div>
                </label>

                <label className="gold-card rounded-xl px-3 py-2 flex items-center gap-2.5 focus-within:border-[#fff0ba]">
                  <CalendarDays className="w-4 h-4 text-[#f5cf6e] shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-[10.5px] font-bold text-[#fce597]">Age *</div>
                    <select
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      className="w-full bg-transparent text-[13px] text-white focus:outline-none cursor-pointer"
                    >
                      <option value="" className="bg-[#091f42]">Select Age</option>
                      {['16–20', '21–25', '26–30', '31–40', '40+'].map((a) => (
                        <option key={a} value={a} className="bg-[#091f42]">
                          {a}
                        </option>
                      ))}
                    </select>
                  </div>
                </label>

                <label className="gold-card rounded-xl px-3 py-2 flex items-center gap-2.5 focus-within:border-[#fff0ba]">
                  <User className="w-4 h-4 text-[#f5cf6e] shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-[10.5px] font-bold text-[#fce597]">Gender *</div>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="w-full bg-transparent text-[13px] text-white focus:outline-none cursor-pointer"
                    >
                      <option value="" className="bg-[#091f42]">Select Gender</option>
                      {['Female', 'Male', 'Non-Binary', 'Prefer not to say'].map((g) => (
                        <option key={g} value={g} className="bg-[#091f42]">
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>
                </label>

                {category === 'Model' && (
                  <label className="sm:col-span-2 gold-card rounded-xl px-3 py-2 flex items-center gap-2.5 focus-within:border-[#fff0ba]">
                    <Ruler className="w-4 h-4 text-[#f5cf6e] shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-[10.5px] font-bold text-[#fce597]">Height (ft / cm) *</div>
                      <input
                        type="text"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        placeholder="e.g. 5.8 ft / 173 cm"
                        className="w-full bg-transparent text-[13px] text-white placeholder:text-[#a8956a] focus:outline-none"
                      />
                    </div>
                  </label>
                )}
              </div>
            </div>

            {/* Step 4: DYNAMIC CATEGORY-SPECIFIC FORM FIELDS */}
            <div
              key={category}
              className="rounded-2xl border border-[#f5cf6e]/55 bg-[#081d3f]/90 p-3.5 space-y-3 screen-enter"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="inline-flex items-center gap-1.5 gold-btn rounded-full px-3.5 py-1 text-[11.5px] font-bold">
                    {category === 'Model' && <Crown className="w-3.5 h-3.5" />}
                    {category === 'Fashion Designer' && <Scissors className="w-3.5 h-3.5" />}
                    {category === 'Fashion' && <Palette className="w-3.5 h-3.5" />}
                    {category === 'Talent' && <Mic className="w-3.5 h-3.5" />}
                    {category === 'Others' && <Briefcase className="w-3.5 h-3.5" />}
                    3. {activeCategoryConfig.heading}
                  </div>
                  <p className="text-[11.5px] text-[#e7d4a2] mt-1.5 leading-snug">
                    {activeCategoryConfig.subtitle}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeCategoryConfig.fields.map((field) => {
                  const val = activeCategoryValues[field.key] || '';
                  const FieldIcon = field.key.toLowerCase().includes('instagram') ||
                    field.key.toLowerCase().includes('social')
                    ? Instagram
                    : field.key.toLowerCase().includes('link') ||
                        field.key.toLowerCase().includes('website')
                      ? Globe
                      : Sparkles;
                  return (
                    <label
                      key={field.key}
                      className={`${
                        field.halfWidth ? '' : 'sm:col-span-2'
                      } rounded-xl bg-[#061630] border border-[#f3c861]/40 px-3 py-2 flex items-center gap-2.5 focus-within:border-[#fff0ba]`}
                    >
                      <FieldIcon className="w-4 h-4 text-[#f5cf6e] shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-[10.5px] font-bold text-[#fce597]">{field.label}</div>
                        {field.type === 'select' ? (
                          <select
                            value={val}
                            onChange={(e) => setCategoryField(field.key, e.target.value)}
                            className="w-full bg-transparent text-[13px] text-white focus:outline-none cursor-pointer"
                          >
                            <option value="" className="bg-[#091f42]">
                              {field.placeholder}
                            </option>
                            {(field.options || []).map((opt) => (
                              <option key={opt} value={opt} className="bg-[#091f42]">
                                {opt}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            type={field.type}
                            value={val}
                            onChange={(e) => setCategoryField(field.key, e.target.value)}
                            placeholder={field.placeholder}
                            className="w-full bg-transparent text-[13px] text-white placeholder:text-[#96add1] focus:outline-none"
                          />
                        )}
                      </div>
                    </label>
                  );
                })}
              </div>

              {/* Dynamic Category Video Upload */}
              <div className="rounded-xl bg-[#061630] border border-dashed border-[#f5cf6e]/60 p-3 space-y-2.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5 text-[11.5px] font-bold text-[#ffe99e]">
                    <Film className="w-4 h-4 text-[#f5cf6e]" />
                    <span>{activeCategoryConfig.videoLabel} (Optional)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => videoInputRef.current?.click()}
                    disabled={videoLoading}
                    className="gold-outline-btn rounded-full px-3.5 py-1.5 text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer active:scale-95 disabled:opacity-60"
                  >
                    <Upload className="w-3.5 h-3.5 text-[#f5cf6e]" />
                    {videoLoading
                      ? 'Loading Video...'
                      : videoPreviewUrl
                        ? 'Change Video'
                        : 'Upload Video'}
                  </button>
                </div>

                {!videoPreviewUrl ? (
                  <button
                    type="button"
                    onClick={() => videoInputRef.current?.click()}
                    className="w-full py-4 rounded-xl bg-[#092042]/70 border border-[#f3c861]/25 flex flex-col items-center justify-center gap-1.5 text-center px-3 cursor-pointer hover:border-[#f5cf6e]/60 transition-colors"
                  >
                    <Video className="w-6 h-6 text-[#f5cf6e]" />
                    <span className="text-[11.5px] text-[#e7d4a2] leading-snug">
                      {activeCategoryConfig.videoHint}
                    </span>
                    <span className="text-[10px] text-[#b5c7e6]">MP4 / MOV / WEBM · Max 60 MB</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-3">
                    <video
                      src={videoPreviewUrl}
                      controls
                      playsInline
                      className="w-24 aspect-[9/16] rounded-xl bg-black border border-[#f5cf6e]/60 object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="text-[12.5px] font-bold text-white truncate">
                        {videoName || 'Uploaded Video'}
                      </div>
                      <div className="text-[11px] text-[#e7d4a2] tabular-nums">
                        Duration: {videoDuration} · Ready for profile &amp; admin review
                      </div>
                      <button
                        type="button"
                        onClick={handleRemoveVideo}
                        className="rounded-full border border-red-500/50 bg-red-950/40 px-3 py-1 text-[11px] font-semibold text-red-200 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        Remove Video
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Portfolio Multi-Photo Upload (3–4 Photos) */}
            <div className="gold-card rounded-2xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="inline-flex items-center gap-1.5 gold-btn rounded-full px-3.5 py-1 text-[11px] font-bold">
                  <ImagePlus className="w-3.5 h-3.5" />
                  Portfolio Gallery Photos ({galleryUrls.length}/4)
                </div>
                {galleryUrls.length < 4 && (
                  <button
                    type="button"
                    onClick={() => galleryInputRef.current?.click()}
                    className="min-h-[36px] gold-outline-btn rounded-full px-3.5 py-1 text-[11.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer active:scale-95"
                  >
                    <Upload className="w-3.5 h-3.5 text-[#f5cf6e]" />
                    Add 3–4 Photos
                  </button>
                )}
              </div>

              <p className="text-[11.5px] text-[#e7d4a2] leading-snug">
                Upload up to 4 {category.toLowerCase()} showcase photos for your Participant Profile gallery.
              </p>

              <div className="grid grid-cols-4 gap-2">
                {[0, 1, 2, 3].map((slotIndex) => {
                  const img = galleryUrls[slotIndex];
                  return img ? (
                    <div
                      key={slotIndex}
                      className="relative aspect-[3/4] rounded-xl overflow-hidden border border-[#f5cf6e]/70 bg-[#071c3d]"
                    >
                      <SafeImage
                        src={img}
                        alt={`Portfolio look ${slotIndex + 1}`}
                        className="w-full h-full object-cover object-top"
                      />
                      <button
                        type="button"
                        onClick={() => removeGalleryPhoto(slotIndex)}
                        aria-label={`Remove photo ${slotIndex + 1}`}
                        className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/80 border border-red-400/70 text-red-200 flex items-center justify-center cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      key={slotIndex}
                      type="button"
                      onClick={() => galleryInputRef.current?.click()}
                      className="aspect-[3/4] rounded-xl border border-dashed border-[#f3c861]/55 bg-[#071c3d]/80 flex flex-col items-center justify-center gap-1 text-[#fce597]/85 hover:border-[#fff0ba] active:scale-95 cursor-pointer"
                    >
                      <ImagePlus className="w-5 h-5 text-[#f5cf6e]" />
                      <span className="text-[10px] font-semibold">Photo {slotIndex + 1}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Short Bio / Additional Message */}
            <div>
              <div className="inline-flex items-center gap-1.5 gold-btn rounded-full px-4 py-1 text-[12px] font-bold mb-2">
                <MessageCircle className="w-3.5 h-3.5" />
                About You / Bio (Optional)
              </div>
              <div className="gold-card rounded-xl p-2.5">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value.slice(0, 500))}
                  rows={2}
                  placeholder={`Share your ${category.toLowerCase()} journey or quote for your profile...`}
                  className="w-full bg-transparent text-[13px] text-white placeholder:text-[#a8956a] focus:outline-none resize-none"
                />
                <div className="text-right text-[10.5px] text-[#e3cb91] tabular-nums">
                  {message.length} / 500
                </div>
              </div>
            </div>

            {/* Payment Details */}
            <div>
              <div className="inline-flex items-center gap-1.5 gold-btn rounded-full px-4 py-1 text-[12px] font-bold mb-2.5">
                <CreditCard className="w-3.5 h-3.5" />
                4. Payment Details * (Mandatory)
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-7 gap-2 mb-3">
                {PAYMENT_METHODS.map((pm) => {
                  const active = paymentMethod === pm.id;
                  return (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id)}
                      className={`rounded-xl py-2.5 px-1.5 min-h-[44px] text-[11.5px] font-extrabold tracking-tight border transition-all cursor-pointer active:scale-95 ${pm.bg} ${
                        active
                          ? 'border-[#ffe599] ring-2 ring-[#f3c861]/70 scale-[1.03]'
                          : 'border-[#f3c861]/30 opacity-85 hover:opacity-100'
                      }`}
                    >
                      {pm.label}
                    </button>
                  );
                })}
              </div>

              <div className="gold-card rounded-xl px-4 py-3 flex items-center justify-between gap-2">
                <div>
                  <p className="text-[13px] font-bold text-white">{category} Registration Fee</p>
                  <p className="text-[11px] text-[#e7d4a2]">
                    Pay securely using {paymentMethod}
                  </p>
                </div>
                <div className="text-[22px] font-extrabold text-[#ffe599] tabular-nums whitespace-nowrap">
                  ₹{selectedFee.toLocaleString('en-IN')} /-
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#f3c861]/35 bg-[#081d3f]/90 px-3 py-2 text-[11.5px] text-[#e6eefc] leading-snug">
              <strong className="text-[#ffe599]">Private Submission Notice:</strong> Your details
              and uploaded video go securely to the COUTURE D&apos;OR Admin Team. Your official
              certificate appears privately on your account once issued.
            </div>

            {error && (
              <p className="text-[12px] font-semibold text-red-300 bg-red-950/60 border border-red-500/50 rounded-xl px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={processing}
              className="w-full gold-btn gold-shimmer-cta rounded-full py-3.5 px-6 min-h-[50px] text-[15px] font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 active:scale-[0.99]"
            >
              <Lock className="w-4 h-4" />
              {processing
                ? 'Submitting Registration...'
                : `Pay ₹${selectedFee.toLocaleString('en-IN')} & Register Now →`}
            </button>
          </div>
        </form>
      </div>

      {/* Trust Footer */}
      <div className="px-3 mt-4">
        <div className="gold-card rounded-full py-2.5 px-4 grid grid-cols-3 divide-x divide-[#f3c861]/35 text-center">
          <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-[#fff1cc]">
            <ShieldCheck className="w-4 h-4 text-[#f5cf6e] shrink-0" />
            <span>Secure</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-[#fff1cc]">
            <Lock className="w-4 h-4 text-[#f5cf6e] shrink-0" />
            <span>Private</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-[#fff1cc]">
            <CheckCircle2 className="w-4 h-4 text-[#f5cf6e] shrink-0" />
            <span>Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
}
