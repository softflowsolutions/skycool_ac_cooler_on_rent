import { Truck, Shield, Wrench, Info, AlertCircle, Sparkles } from 'lucide-react';
import type { Product, PricingPlan } from '@/types';
import { formatPrice } from '@/lib/utils';

interface PricingCardProps {
  product: Product;
}

export function PricingCard({ product }: PricingCardProps) {
  // If product is Coming Soon, show notice with no pricing
  if (product.comingSoon) {
    return (
      <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-2">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-100 border border-amber-200 px-3 py-1 rounded-full">
            Coming Soon
          </span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-1">Pricing Coming Soon</h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-4">
          This product is currently Coming Soon. Rental packages and pricing will be announced shortly.
        </p>
        <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-500 flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
          <span>Online bookings and enquiries are currently closed for this item.</span>
        </div>
      </div>
    );
  }

  // Active pricing plans according to sheet (4 Month, 6 Month, 12 Month, 1 Day, etc.)
  const plans: PricingPlan[] =
    product.pricing.plans && product.pricing.plans.length > 0
      ? product.pricing.plans
      : [
          { label: '4 Months Package', price: product.pricing.fourMonth || product.pricing.quarterly, durationMonths: 4, perMonthEquivalent: Math.round((product.pricing.fourMonth || product.pricing.quarterly) / 4), isPopular: true },
          { label: '6 Months Package', price: product.pricing.sixMonth || product.pricing.halfYearly, durationMonths: 6, perMonthEquivalent: Math.round((product.pricing.sixMonth || product.pricing.halfYearly) / 6) },
          { label: '12 Months Package', price: product.pricing.twelveMonth || product.pricing.yearly, durationMonths: 12, perMonthEquivalent: Math.round((product.pricing.twelveMonth || product.pricing.yearly) / 12) },
        ];

  const primaryPlan = plans.find((p) => p.isPopular) || plans[0];
  const hasDeposit = product.deposit > 0;

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
      {/* Header Pricing Summary */}
      <div>
        <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              {formatPrice(primaryPlan.price)}
            </span>
            <span className="text-sm font-semibold text-gray-600">
              / {primaryPlan.label}
            </span>
          </div>
          {primaryPlan.perMonthEquivalent && (
            <span className="text-xs font-bold text-sky-700 bg-sky-50 border border-sky-200 px-2.5 py-1 rounded-full">
              ≈ {formatPrice(primaryPlan.perMonthEquivalent)}/month
            </span>
          )}
        </div>

        {product.pricing.daily && (
          <div className="text-xs font-semibold text-emerald-700 mt-1 flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              1-Day Short-Term Rental available:{' '}
              <strong>{product.pricing.oneDayPriceText || `${formatPrice(product.pricing.daily)} / day`}</strong>
            </span>
          </div>
        )}
      </div>

      {/* Trust & Policy Tags */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-gray-600 pt-3 border-t border-gray-100">
        <span className="flex items-center gap-1">
          <Truck className="h-3.5 w-3.5 text-gray-500" />
          {product.shippingNote || 'Transportation charges applicable'}
        </span>
        <span className="flex items-center gap-1">
          <Shield className="h-3.5 w-3.5 text-gray-500" />
          {hasDeposit ? `Refundable deposit ${formatPrice(product.deposit)}` : 'Zero Deposit'}
        </span>
        {product.installationNote && (
          <span className="flex items-center gap-1 text-emerald-700 font-medium">
            <Wrench className="h-3.5 w-3.5" />
            {product.installationNote}
          </span>
        )}
      </div>

      {/* Packages Grid according to Sheet (4 Month, 6 Month, 12 Month, 1 Day) */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2.5">
          Available Rental Packages & Rates
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-xl border transition-all ${
                plan.isPopular
                  ? 'border-sky-500 bg-sky-50/50 shadow-xs'
                  : 'border-gray-200 bg-gray-50/40 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="text-xs font-bold text-gray-900">{plan.label}</span>
                {plan.isPopular && (
                  <span className="text-[9px] bg-sky-600 text-white font-bold px-1.5 py-0.5 rounded">
                    Popular
                  </span>
                )}
              </div>
              <div className="text-lg font-extrabold text-gray-900">
                {formatPrice(plan.price)}
              </div>
              {plan.perMonthEquivalent ? (
                <div className="text-[11px] text-gray-500 mt-0.5">
                  ≈ {formatPrice(plan.perMonthEquivalent)}/month
                </div>
              ) : plan.note ? (
                <div className="text-[11px] text-gray-500 mt-0.5">{plan.note}</div>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      {/* Row Notes from Sheet */}
      <div className="pt-3 border-t border-gray-100 space-y-1.5 text-xs">
        {product.pricingNote && (
          <div className="flex items-start gap-1.5 text-gray-700">
            <Info className="h-3.5 w-3.5 text-sky-600 mt-0.5 shrink-0" />
            <span>{product.pricingNote}</span>
          </div>
        )}
        {product.shippingNote && (
          <div className="flex items-start gap-1.5 text-amber-800 bg-amber-50/80 border border-amber-200/60 rounded-lg px-2.5 py-1.5">
            <Truck className="h-3.5 w-3.5 text-amber-600 mt-0.5 shrink-0" />
            <span>{product.shippingNote}</span>
          </div>
        )}
        {product.installationNote && (
          <div className="flex items-start gap-1.5 text-emerald-800 bg-emerald-50/80 border border-emerald-200/60 rounded-lg px-2.5 py-1.5">
            <Wrench className="h-3.5 w-3.5 text-emerald-600 mt-0.5 shrink-0" />
            <span>{product.installationNote}</span>
          </div>
        )}
      </div>
    </div>
  );
}
