'use client';

import { useState, useMemo } from 'react';
import { Minus, Plus, Phone, MapPin, Calendar, ShieldCheck, MessageCircle, AlertCircle } from 'lucide-react';
import type { Product, PricingPlan } from '@/types';
import { CITIES } from '@/lib/constants';
import { cn, formatPrice, generateWhatsAppLink, generateCallLink } from '@/lib/utils';
import { SITE_CONFIG } from '@/lib/constants';

interface ConfigurationFormProps {
  product: Product;
}

export function ConfigurationForm({ product }: ConfigurationFormProps) {
  const isComingSoon = Boolean(product.comingSoon);

  const plans: PricingPlan[] | null =
    product.pricing.plans && product.pricing.plans.length > 0 ? product.pricing.plans : null;

  // Selected plan index if custom plans exist
  const [selectedPlanIndex, setSelectedPlanIndex] = useState<number>(() => {
    if (!plans) return 0;
    const popularIdx = plans.findIndex((p) => p.isPopular);
    return popularIdx >= 0 ? popularIdx : 0;
  });

  // Fallback durations if no custom plans
  const [duration, setDuration] = useState<1 | 4 | 6 | 12>(4);
  const [quantity, setQuantity] = useState(1);
  const [city, setCity] = useState(CITIES[0]);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Pricing calculation
  const currentPlan = plans ? plans[selectedPlanIndex] : null;

  const total = useMemo(() => {
    if (isComingSoon) return 0;
    if (currentPlan) {
      return currentPlan.price * quantity;
    }
    const fallbackPricing: Record<number, number> = {
      1: product.pricing.monthly,
      4: product.pricing.fourMonth || product.pricing.quarterly,
      6: product.pricing.sixMonth || product.pricing.halfYearly,
      12: product.pricing.twelveMonth || product.pricing.yearly,
    };
    return (fallbackPricing[duration] || product.pricing.monthly * duration) * quantity;
  }, [isComingSoon, currentPlan, quantity, duration, product.pricing]);

  const monthlyEquivalent = useMemo(() => {
    if (currentPlan?.perMonthEquivalent) {
      return currentPlan.perMonthEquivalent;
    }
    if (currentPlan?.durationMonths && currentPlan.durationMonths > 0) {
      return Math.round(currentPlan.price / currentPlan.durationMonths);
    }
    if (!currentPlan && duration > 0) {
      return Math.round(total / (duration * quantity));
    }
    return null;
  }, [currentPlan, duration, total, quantity]);

  const fallbackDurations = [
    { value: 1 as const, label: '1 Month' },
    { value: 4 as const, label: '4 Months Package' },
    { value: 6 as const, label: '6 Months Package' },
    { value: 12 as const, label: '12 Months Package' },
  ];

  const planLabel = currentPlan ? currentPlan.label : `${duration} Months Package`;

  const whatsappMessage = `Hi ${SITE_CONFIG.name}! 🧊

I want to rent the following from ${SITE_CONFIG.name}:

📦 Product: ${product.name}
🏷️ Brand: ${product.brand}
📊 Capacity: ${product.capacity}
🔢 Quantity: ${quantity}
⏱️ Selected Package: ${planLabel}
📍 City: ${city}
💰 Estimated Total: ${formatPrice(total)}
${monthlyEquivalent ? `📅 Effective Monthly: ${formatPrice(monthlyEquivalent)}/month` : ''}
${currentPlan?.note ? `ℹ️ Note: ${currentPlan.note}` : ''}
${product.shippingNote ? `🚚 ${product.shippingNote}` : ''}
${product.installationNote ? `🔧 ${product.installationNote}` : ''}

Please confirm availability and share booking details.

---
Sent from: ${SITE_CONFIG.name} (${SITE_CONFIG.url})`;

  const handleWhatsApp = () => {
    if (isComingSoon) return;
    if (!agreed) {
      setError('Please accept the Terms & Conditions to proceed.');
      return;
    }
    setError(null);
    window.open(generateWhatsAppLink(whatsappMessage, SITE_CONFIG.whatsapp), '_blank');
  };

  if (isComingSoon) {
    return (
      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg border border-gray-100 space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-lg text-gray-900">Configure Your Rental</h3>
          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-200">
            Coming Soon
          </span>
        </div>

        <div className="bg-amber-50/70 rounded-2xl p-6 text-center border border-amber-200/80">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700 mb-3">
            <AlertCircle className="h-6 w-6" />
          </div>
          <h4 className="text-base font-bold text-gray-900 mb-1">Enquiries Currently Paused</h4>
          <p className="text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
            This product is marked as <strong>Coming Soon</strong>. Online bookings and enquiries are temporarily disabled while inventory is being updated.
          </p>
        </div>

        {/* Grayed-out Disabled Action Buttons */}
        <div className="space-y-2.5">
          <button
            type="button"
            disabled
            className="w-full inline-flex items-center justify-center gap-2 bg-gray-200 text-gray-400 rounded-xl px-6 py-3.5 font-bold text-base cursor-not-allowed border border-gray-300 pointer-events-none select-none"
          >
            <MessageCircle className="h-5 w-5 text-gray-400" />
            Order on WhatsApp (Coming Soon)
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled
              className="inline-flex items-center justify-center gap-2 bg-gray-100 text-gray-400 rounded-xl px-4 py-3 font-bold text-sm cursor-not-allowed border border-gray-200 pointer-events-none select-none"
            >
              <Phone className="h-4 w-4 text-gray-400" />
              Call Now
            </button>
            <button
              type="button"
              disabled
              className="inline-flex items-center justify-center gap-2 bg-gray-100 text-gray-400 rounded-xl px-4 py-3 font-bold text-sm cursor-not-allowed border border-gray-200 pointer-events-none select-none"
            >
              <Calendar className="h-4 w-4 text-gray-400" />
              Send Enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg border border-gray-100 space-y-5">
      <div>
        <h3 className="font-display font-bold text-lg text-gray-900 mb-3">Configure Your Rental</h3>

        {/* Rental Plan / Duration */}
        <div>
          <label className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2 block">
            Rental Package / Duration
          </label>
          {plans ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
              {plans.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedPlanIndex(idx)}
                  className={cn(
                    'p-3 rounded-xl text-left transition-all border-2 flex flex-col justify-between',
                    selectedPlanIndex === idx
                      ? 'bg-sky-50 border-sky-600 text-sky-950 shadow-sm'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
                  )}
                >
                  <div className="flex items-center justify-between gap-1 w-full mb-1">
                    <span className="text-xs font-bold leading-tight">{p.label}</span>
                    {p.isPopular && (
                      <span className="text-[9px] font-bold uppercase tracking-wider bg-sky-600 text-white px-1.5 py-0.2 rounded">
                        Best
                      </span>
                    )}
                  </div>
                  <span className="text-base font-extrabold text-gray-900">
                    {formatPrice(p.price)}
                  </span>
                  {p.perMonthEquivalent ? (
                    <span className="text-[11px] text-gray-500 mt-0.5">
                      ≈ {formatPrice(p.perMonthEquivalent)}/mo
                    </span>
                  ) : p.note ? (
                    <span className="text-[10px] text-gray-500 mt-0.5 truncate">{p.note}</span>
                  ) : null}
                </button>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {fallbackDurations.map((d) => (
                <button
                  key={d.value}
                  type="button"
                  onClick={() => setDuration(d.value)}
                  className={cn(
                    'px-3 py-2.5 rounded-xl text-sm font-semibold transition-all border-2',
                    duration === d.value
                      ? 'bg-brand text-white border-transparent'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
                  )}
                >
                  {d.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quantity */}
      <div>
        <label className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2 block">
          Quantity
        </label>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={quantity <= 1}
            className="h-10 w-10 rounded-xl bg-gray-100 hover:bg-gray-200 disabled:opacity-40 flex items-center justify-center text-gray-700"
            aria-label="Decrease quantity"
          >
            <Minus className="h-4 w-4" />
          </button>
          <div className="flex-1 text-center">
            <span className="font-display text-2xl font-bold text-gray-900">{quantity}</span>
            <span className="text-xs text-gray-500 ml-2">units</span>
          </div>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(10, q + 1))}
            disabled={quantity >= 10}
            className="h-10 w-10 rounded-xl bg-gray-100 hover:bg-gray-200 disabled:opacity-40 flex items-center justify-center text-gray-700"
            aria-label="Increase quantity"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* City */}
      <div>
        <label className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2 block">
          Delivery City
        </label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="input-base pl-10 pr-8 appearance-none bg-no-repeat bg-right cursor-pointer"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='12' viewBox='0 0 12 12' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M3 4.5L6 7.5L9 4.5' stroke='%236B7280' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")`,
              backgroundPosition: 'right 1rem center',
            }}
          >
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Price Summary */}
      <div className="bg-gray-900 rounded-2xl p-4 sm:p-5 text-white">
        <div className="flex justify-between items-baseline mb-2">
          <span className="text-sm opacity-90">Total for {planLabel} ({quantity} {quantity === 1 ? 'unit' : 'units'})</span>
          <span className="font-display text-2xl sm:text-3xl font-extrabold">{formatPrice(total)}</span>
        </div>
        <div className="flex justify-between items-center text-xs sm:text-sm opacity-90">
          {monthlyEquivalent && <span>≈ {formatPrice(monthlyEquivalent * quantity)}/month</span>}
          {currentPlan?.save && (
            <span className="bg-white/20 px-2 py-0.5 rounded-full font-bold">
              Save {currentPlan.save}
            </span>
          )}
        </div>
        {(currentPlan?.note || product.shippingNote || product.installationNote) && (
          <div className="border-t border-gray-700/60 mt-3 pt-2 text-[11px] text-gray-300 space-y-0.5">
            {currentPlan?.note && <p>ℹ️ {currentPlan.note}</p>}
            {product.shippingNote && <p>🚚 {product.shippingNote}</p>}
            {product.installationNote && <p>🔧 {product.installationNote}</p>}
          </div>
        )}
      </div>

      {/* CTA Buttons */}
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={handleWhatsApp}
          className="w-full inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white rounded-xl px-6 py-3.5 font-bold text-base shadow-md transition-all active:scale-[0.98]"
        >
          <MessageCircle className="h-5 w-5" />
          Order on WhatsApp
        </button>
        <div className="grid grid-cols-2 gap-2">
          <a
            href={generateCallLink(SITE_CONFIG.phone)}
            className="inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-white rounded-xl px-4 py-3 font-bold text-sm shadow-md transition-all"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
          <a
            href="#enquiry"
            className="inline-flex items-center justify-center gap-2 bg-white border-2 border-sky-500 text-sky-600 hover:bg-sky-50 rounded-xl px-4 py-3 font-bold text-sm transition-all"
          >
            <Calendar className="h-4 w-4" />
            Send Enquiry
          </a>
        </div>
      </div>

      {/* Terms Checkbox */}
      <div>
        <label className="flex items-start gap-2 cursor-pointer group">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => {
              setAgreed(e.target.checked);
              if (e.target.checked) setError(null);
            }}
            className="mt-0.5 h-4 w-4 rounded border-gray-300 text-sky-600 focus:ring-sky-500 cursor-pointer flex-shrink-0"
          />
          <span className="text-xs text-gray-600 leading-relaxed">
            I agree to the{' '}
            <a href="/terms" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:underline font-semibold">
              Terms & Conditions
            </a>
            {' '}and{' '}
            <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:underline font-semibold">
              Privacy Policy
            </a>
            . I understand that submitting this enquiry does not guarantee availability.
          </span>
        </label>
        {error && (
          <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1">
            <ShieldCheck className="h-3 w-3" />
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
