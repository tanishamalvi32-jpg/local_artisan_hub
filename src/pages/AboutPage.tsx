import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../components/Navbar';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const pillars = [
    {
      label: 'Our Purpose',
      title: 'Digital Visibility for Rural Makers',
      description: 'To help rural artisans gain digital visibility.',
    },
    {
      label: 'Our Approach',
      title: 'Discovery Without Complexity',
      description:
        'To make traditional crafts easier for customers to discover.',
    },
    {
      label: 'Our Vision',
      title: 'Craft Beyond Boundaries',
      description:
        'A future where local craftsmanship can reach audiences beyond geographical boundaries while preserving the identity and story behind every handmade product.',
    },
  ];

  const steps = [
    {
      step: '01',
      title: 'Artisan Joins',
      description:
        'The artisan creates a profile and shares information about their craft.',
    },
    {
      step: '02',
      title: 'Craft is Showcased',
      description:
        'Products and artisan stories are displayed on the platform.',
    },
    {
      step: '03',
      title: 'Customer Discovers',
      description:
        'Customers browse categories and discover artisans and products.',
    },
    {
      step: '04',
      title: 'Customer Enquires',
      description:
        'The customer sends an enquiry and can connect with the artisan.',
    },
  ];

  return (
    <div className="paper-grain">
      {/* Editorial Intro */}
      <section className="bg-[#FFFDF9] border-b border-[#E3D8C6] py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-medium tracking-widest uppercase text-[#B85C38]">
              Design Thinking Project
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#3B2A20] leading-tight">
              About LOCAL ARTISAN HUB
            </h1>
            <p className="text-lg sm:text-xl text-[#3B2A20] leading-relaxed font-serif">
              LOCAL ARTISAN HUB is a Design Thinking project focused on
              improving the visibility and accessibility of rural craftsmanship
              through a simple digital platform.
            </p>
            <p className="text-base text-[#665144] leading-relaxed">
              The platform is designed to bridge the gap between rural artisans
              and potential customers by giving artisans a place to showcase
              their products, skills and stories. Rather than replacing the
              artisan&apos;s work with an impersonal marketplace, LOCAL ARTISAN
              HUB centers on Visibility, Discovery, and Connection.
            </p>
          </div>
        </div>
      </section>

      {/* Three Core Pillars */}
      <section className="py-14 sm:py-16 border-b border-[#E3D8C6]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar) => (
              <div
                key={pillar.label}
                className="bg-[#FFFDF9] border border-[#E3D8C6] rounded-lg p-7 sm:p-8 flex flex-col"
              >
                <p className="text-xs font-semibold tracking-widest uppercase text-[#B85C38] mb-3">
                  {pillar.label}
                </p>
                <h2 className="font-serif text-2xl font-semibold text-[#3B2A20] mb-3">
                  {pillar.title}
                </h2>
                <p className="text-sm sm:text-base text-[#665144] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-14 sm:py-16 bg-[#FFFDF9] border-b border-[#E3D8C6]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium tracking-widest uppercase text-[#7D8B68] mb-2">
              Platform Flow
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3B2A20]">
              Explore → Discover → Learn → Enquire → Connect
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((item) => (
              <div key={item.step} className="space-y-3">
                <div className="w-11 h-11 rounded-full bg-[#F8F3EA] border border-[#B85C38] text-[#B85C38] font-serif font-semibold flex items-center justify-center tabular-nums">
                  {item.step}
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#3B2A20]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#665144] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#3B2A20] text-[#F8F3EA] rounded-lg p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl space-y-2">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F8F3EA]">
                Discover Handmade Craftsmanship Today
              </h2>
              <p className="text-sm sm:text-base text-[#E6DDD0]">
                Browse craft traditions across regions or submit an artisan
                profile to join the showcase.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('explore')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium rounded-md bg-[#B85C38] text-white hover:bg-[#9A4828] cursor-pointer transition-colors whitespace-nowrap"
              >
                <span>Explore Crafts</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('join')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium rounded-md border border-[#F8F3EA]/60 text-[#F8F3EA] hover:bg-[#523B2E] cursor-pointer transition-colors whitespace-nowrap"
              >
                <span>Join as an Artisan</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
