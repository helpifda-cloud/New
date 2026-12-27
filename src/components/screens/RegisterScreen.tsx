import React, { useState } from 'react';
import {
  CalendarDays,
  Check,
  CheckCircle2,
  CreditCard,
  Crown,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Mic,
  MoreHorizontal,
  Phone,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
  User,
} from 'lucide-react';
import type { ScreenId } from '../../data/coutureData';
import { BrandLockup, SafeImage } from '../CoutureChrome';

export interface RegistrationPayload {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  age: string;
  gender: string;
  category: string;
  message: string;
  paymentMethod: string;
  certId: string;
}

interface RegisterScreenProps {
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

export function RegisterScreen({ onBack, onComplete }: RegisterScreenProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [category, setCategory] = useState('Model');
  const [message, setMessage] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Razorpay');
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !city.trim() || !age || !gender) {
      setError('Please fill in all required Personal Details fields marked with *.');
      return;
    }
    setError('');
    setProcessing(true);
    window.setTimeout(() => {
      setProcessing(false);
      const certId = `CD-2026-${String(Math.floor(100 + Math.random() * 899))}`;
      onComplete({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        city: city.trim(),
        age,
        gender,
        category,
        message: message.trim(),
        paymentMethod,
        certId,
      });
    }, 900);
  };

  return (
    <div className="min-h-full flex flex-col luxury-stage-bg gold-ribbon-wave screen-enter pb-5">
      {/* Top Bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between px-3.5 safe-pt pb-2 bg-[#050402]/88 backdrop-blur-md border-b border-[#f3c861]/15">
        <button
          type="button"
          onClick={onBack}
          className="gold-outline-btn rounded-full px-4 min-h-[42px] text-[13px] font-semibold cursor-pointer active:scale-95"
        >
          ← Back
        </button>
        <BrandLockup compact />
        <div className="w-[72px]" />
      </div>

      {/* Main Split Header & Form matching WA0033 */}
      <div className="px-3 pt-2 grid grid-cols-1 sm:grid-cols-12 gap-3 items-start flex-1">
        {/* Left Visual Column */}
        <div className="hidden sm:flex sm:col-span-4 flex-col items-center text-center pt-2 sticky top-4">
          <SafeImage
            src="/assets/extracted/hero-queen-register.jpg"
            alt="Couture D'Or Ambassador"
            className="w-full max-h-[300px] object-cover object-top rounded-3xl mask-fade-edges"
          />
          <div className="flex items-center gap-2 -mt-6 relative z-10">
            <SafeImage
              src="/assets/extracted/hero-trophy-register.jpg"
              alt="Golden Trophy"
              className="h-28 w-auto object-contain mask-fade-edges"
            />
            <p className="gold-text-script text-[32px] leading-[0.88] text-left">
              Dream
              <br />
              Design
              <br />
              Shine
            </p>
          </div>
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
          <div className="text-center">
            <h1 className="gold-text-script text-[42px] sm:text-[48px] leading-[0.85]">
              Registration Form
            </h1>
            <p className="text-[13px] italic text-[#fff2cc] font-serif mt-1">
              Be a Part of Our Prestigious Event
            </p>
          </div>

          <div className="gold-card-glow rounded-[22px] p-3.5 sm:p-4 space-y-4">
            {/* Personal Details */}
            <div>
              <div className="inline-flex items-center gap-2 gold-btn rounded-full px-4 py-1 text-[12px] font-bold mb-2.5">
                <User className="w-3.5 h-3.5" />
                Personal Details *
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
                      className="w-full bg-transparent text-[12.5px] text-white placeholder:text-[#a8956a] focus:outline-none"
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
                      className="w-full bg-transparent text-[12.5px] text-white placeholder:text-[#a8956a] focus:outline-none"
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
                      className="w-full bg-transparent text-[12.5px] text-white placeholder:text-[#a8956a] focus:outline-none tabular-nums"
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
                      placeholder="Enter your city"
                      className="w-full bg-transparent text-[12.5px] text-white placeholder:text-[#a8956a] focus:outline-none"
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
                      className="w-full bg-transparent text-[12.5px] text-white focus:outline-none cursor-pointer"
                    >
                      <option value="" className="bg-[#120d06]">Select Age</option>
                      {['16–20', '21–25', '26–30', '31–40', '40+'].map((a) => (
                        <option key={a} value={a} className="bg-[#120d06]">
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
                      className="w-full bg-transparent text-[12.5px] text-white focus:outline-none cursor-pointer"
                    >
                      <option value="" className="bg-[#120d06]">Select Gender</option>
                      {['Female', 'Male', 'Non-Binary', 'Prefer not to say'].map((g) => (
                        <option key={g} value={g} className="bg-[#120d06]">
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>
                </label>
              </div>
            </div>

            {/* Select Category */}
            <div>
              <div className="inline-flex items-center gap-1.5 gold-btn rounded-full px-4 py-1 text-[12px] font-bold mb-2.5">
                <Star className="w-3.5 h-3.5 fill-[#160e02]" />
                Select Category *
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {CATEGORIES.map(({ id, label, icon: Icon }) => {
                  const active = category === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setCategory(id)}
                      className={`relative rounded-xl px-2 py-3 min-h-[68px] flex flex-col items-center justify-center text-center gap-1.5 cursor-pointer transition-all active:scale-95 ${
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
                      <Icon className="w-5 h-5" />
                      <span className="text-[11px] font-bold leading-tight">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Additional Message */}
            <div>
              <div className="inline-flex items-center gap-1.5 gold-btn rounded-full px-4 py-1 text-[12px] font-bold mb-2">
                <MessageCircle className="w-3.5 h-3.5" />
                Additional Message (Optional)
              </div>
              <div className="gold-card rounded-xl p-2.5">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value.slice(0, 500))}
                  rows={2}
                  placeholder="Write your message here..."
                  className="w-full bg-transparent text-[12.5px] text-white placeholder:text-[#a8956a] focus:outline-none resize-none"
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
                Payment Details * (Mandatory)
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
                  <p className="text-[13px] font-bold text-white">Registration Fee</p>
                  <p className="text-[11px] text-[#e7d4a2]">
                    Pay securely using {paymentMethod}
                  </p>
                </div>
                <div className="text-[22px] font-extrabold text-[#ffe599] tabular-nums whitespace-nowrap">
                  ₹1,000 /-
                </div>
              </div>
            </div>

            {error && (
              <p className="text-[12px] font-semibold text-red-300 bg-red-950/60 border border-red-500/50 rounded-xl px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={processing}
              className="w-full gold-btn rounded-full py-3.5 px-6 text-[15px] font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
            >
              <Lock className="w-4 h-4" />
              {processing ? 'Processing Payment...' : 'Pay & Register Now →'}
            </button>
          </div>
        </form>
      </div>

      {/* Trust Footer */}
      <div className="px-3 mt-4">
        <div className="gold-card rounded-full py-2.5 px-4 grid grid-cols-3 divide-x divide-[#f3c861]/35 text-center">
          <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-[#fff1cc]">
            <ShieldCheck className="w-4 h-4 text-[#f5cf6e] shrink-0" />
            <span>Secure Payments</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-[#fff1cc]">
            <Lock className="w-4 h-4 text-[#f5cf6e] shrink-0" />
            <span>Your Data is Safe</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-[#fff1cc]">
            <CheckCircle2 className="w-4 h-4 text-[#f5cf6e] shrink-0" />
            <span>Trusted Event</span>
          </div>
        </div>
      </div>
    </div>
  );
}
