import Link from 'next/link';
import { Wrench, Building2, ArrowRight } from 'lucide-react';

const PARTNERS = [
  {
    icon: Wrench,
    title: 'Technician Registration',
    description:
      'For certified AC and home-appliance technicians. Onboarding within 3 working days.',
    bullets: [
      'Name, phone, address, pincode',
      'Service type & experience',
      'Availability & certifications',
    ],
    href: '/contact/technician',
    iconBg: 'bg-brand',
    iconColor: 'text-white',
    accent: 'text-brand',
  },
  {
    icon: Building2,
    title: 'Vendor Registration',
    description:
      'For partner businesses — rental supply, AMC, installation or service partners.',
    bullets: [
      'Business name, GSTIN, contact person',
      'Service categories & coverage area',
      'Pricing model & team size',
    ],
    href: '/contact/vendor',
    iconBg: 'bg-highlight',
    iconColor: 'text-white',
    accent: 'text-highlight',
  },
];

export function PartnerWithUs() {
  return (
    <section className="bg-gray-50 py-12 sm:py-16 lg:py-20">
      <div className="container-app">
        <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-12">
          <p className="text-xs font-medium uppercase tracking-widest text-red-600 mb-2">
            Partner With Us
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 tracking-tight">
            Join the AC Cooler on Rent Network
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
            Are you a certified technician or a business interested in partnering
            with us? Register on the dedicated page to start onboarding.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 lg:gap-6 max-w-4xl mx-auto">
          {PARTNERS.map((p) => {
            const Icon = p.icon;
            return (
              <Link
                key={p.title}
                href={p.href}
                className="group relative bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden p-6 sm:p-8"
              >
                <div
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${p.iconBg} ${p.iconColor} shadow-md mb-4 transition-transform group-hover:scale-110`}
                >
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="font-bold text-xl sm:text-2xl text-gray-900 mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  {p.description}
                </p>
                <ul className="text-sm text-gray-700 space-y-1.5 mb-5">
                  {p.bullets.map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <span
                        className={`mt-1 inline-block h-1.5 w-1.5 rounded-full ${p.iconBg}`}
                      />
                      {line}
                    </li>
                  ))}
                </ul>
                <span
                  className={`inline-flex items-center gap-1 text-sm font-bold ${p.accent} group-hover:gap-2 transition-all`}
                >
                  Open registration form
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
