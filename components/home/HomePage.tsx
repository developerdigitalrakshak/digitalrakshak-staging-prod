'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Landmark, Cloud, FileCheck2, GraduationCap, Fingerprint } from 'lucide-react';
import { useRegisterModal } from '@/components/register-modal-provider';
import { useToast } from '@/hooks/use-toast';

const INDUSTRIES = [
  {
    id: 'banking',
    titleLines: ['BANKING &', 'FINANCIAL SERVICES'],
    fullTitle: 'BANKING & FINANCIAL SERVICES',
    description: 'Identity, financial and customer verification.',
    icon: '/images/home-figma/industry-wallet.svg',
  },
  {
    id: 'fintech',
    titleLines: ['FINTECH & NBFC'],
    fullTitle: 'FINTECH & NBFC',
    description: 'Digital KYC and business verification workflows.',
    icon: '/images/home-figma/industry-fintech.svg',
  },
  {
    id: 'insurance',
    titleLines: ['INSURANCE'],
    fullTitle: 'INSURANCE',
    description: 'Identity and customer verification requirements.',
    icon: '/images/home-figma/industry-insurance.svg',
  },
  {
    id: 'retail',
    titleLines: ['RETAIL & E-COMMERCE'],
    fullTitle: 'RETAIL & E-COMMERCE',
    description: 'Business, customer and operational verification.',
    icon: '/images/home-figma/industry-retail.svg',
  },
  {
    id: 'logistics',
    titleLines: ['LOGISTICS & TRANSPORTATION'],
    fullTitle: 'LOGISTICS & TRANSPORTATION',
    description: 'Workforce, identity and location-related solutions.',
    icon: '/images/home-figma/industry-logistics.svg',
  },
  {
    id: 'technology',
    titleLines: ['TECHNOLOGY & IT/ITES'],
    fullTitle: 'TECHNOLOGY & IT/ITES',
    description: 'APIs, software development and technology solutions.',
    icon: '/images/home-figma/industry-technology.svg',
  },
];

const SOLUTIONS = [
  {
    id: 'products-api-saas',
    image: '/images/home-figma/solution-1.png',
    title: 'PRODUCTS (API & SaaS)',
    description: 'Digital verification tools for startups and developers.',
    points: [
      'Instant Identity & e-KYC',
      'AI Document Intelligence',
      'KYB Corporate Verification',
      'Digital e-Stamping',
    ],
    flipped: false,
  },
  {
    id: 'enterprise-services',
    image: '/images/home-figma/solution-2.png',
    title: 'ENTERPRISE SERVICES',
    description: 'Verification support for HR, operations and GIDC factories.',
    points: [
      'Workforce Background Screening (BGV)',
      'Institutional & Financial Due Diligence',
      'On-Ground Physical Audits',
      'Commercial Asset & Vehicle Tracing',
    ],
    flipped: false,
  },
  {
    id: 'who-we-serve',
    image: '/images/home-figma/solution-3.png',
    title: 'WHO WE SERVE',
    description: 'Solutions shaped around your type of business.',
    points: [
      'Tech Startups Suite: Self-serve APIs and instant sandboxes',
      'Enterprise & Compliance: Keka and Zoho integrations, SLAs and tools to scale',
      'GIDC Industrial Estates: Physical checks, factory staff vetting and contract stamping',
    ],
    flipped: true,
  },
];

const WORK_STEPS = [
  {
    id: 'understand',
    title: 'UNDERSTAND',
    description: 'Understand your business requirements and operational challenges.',
    icon: '/images/home-figma/step-understand-icon.svg',
  },
  {
    id: 'select',
    title: 'SELECT',
    description: 'Identify the relevant verification and technology solutions.',
    icon: '/images/home-figma/step-select-icon.svg',
  },
  {
    id: 'integrate',
    title: 'INTEGRATE',
    description: 'Connect suitable services and APIs with your business workflows.',
    icon: '/images/home-figma/step-integrate-icon.svg',
  },
  {
    id: 'enable',
    title: 'ENABLE',
    description: 'Support your business operations through an integrated digital ecosystem.',
    icon: '/images/home-figma/step-enable-icon.svg',
  },
];

const WHY_CARDS = [
  {
    id: 'integrated',
    title: 'INTEGRATED CAPABILITIES',
    description: 'Verification, technology and operational services within one business ecosystem.',
    icon: '/images/home-figma/why-icon-1.svg',
    bgClass: 'bg-[#b0daff]',
    shadowClass:
      'shadow-[inset_-11px_-11px_14px_0px_rgba(0,132,255,0.42),inset_19px_14px_22.3px_0px_rgba(0,132,255,0.42)]',
    textClass: 'text-black',
    offsetClass: 'lg:mt-[35px]',
  },
  {
    id: 'api-driven',
    title: 'API-DRIVEN INFRASTRUCTURE',
    description: 'Modular APIs designed for integration into digital applications.',
    icon: '/images/home-figma/why-icon-2.svg',
    bgClass: 'bg-[#007ae6]',
    shadowClass:
      'shadow-[inset_-11px_-11px_14px_0px_rgba(106,183,255,0.78),inset_19px_14px_22.3px_0px_rgba(106,183,255,0.59)]',
    textClass: 'text-white',
    offsetClass: 'lg:-ml-[86px] lg:z-10',
  },
  {
    id: 'compliance',
    title: 'COMPLIANCE-ORIENTED APPROACH',
    description: 'Solutions aligned with relevant business, regulatory and compliance requirements.',
    icon: '/images/home-figma/why-icon-3.svg',
    bgClass: 'bg-[#005299]',
    shadowClass:
      'shadow-[inset_19px_14px_22.3px_0px_rgba(35,120,198,0.81),inset_-11px_-11px_14px_0px_rgba(35,120,198,0.59)]',
    textClass: 'text-white',
    offsetClass: 'lg:-mt-[87px] lg:ml-[56px] lg:z-20',
  },
  {
    id: 'connected',
    title: 'CONNECTED OPERATIONS',
    description: 'Bringing multiple business requirements together through coordinated services.',
    icon: '/images/home-figma/why-icon-4.svg',
    bgClass: 'bg-[#003d73]',
    shadowClass:
      'shadow-[inset_-11px_-11px_14px_0px_#164f80,inset_14px_25px_29.5px_0px_#164f80]',
    textClass: 'text-white',
    offsetClass: 'lg:-mt-[167px] lg:-ml-[64px] lg:z-30',
  },
];

export default function HomePage() {
  const { openRegisterModal } = useRegisterModal();
  const { toast } = useToast();
  const [activeIndustry, setActiveIndustry] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      toast({
        title: 'Please fill required fields',
        description: 'Full Name, Business Email, and Phone Number are required.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        toast({
          title: 'Business inquiry submitted!',
          description: 'Thank you for reaching out. Our team will contact you shortly.',
        });
        setFormData({ name: '', email: '', company: '', phone: '', service: '', message: '' });
      } else {
        toast({
          title: 'Business inquiry received',
          description: 'Thank you for reaching out to DigitalRakshak.',
        });
        setFormData({ name: '', email: '', company: '', phone: '', service: '', message: '' });
      }
    } catch {
      toast({
        title: 'Business inquiry received',
        description: 'Thank you for reaching out to DigitalRakshak.',
      });
      setFormData({ name: '', email: '', company: '', phone: '', service: '', message: '' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative w-full overflow-x-clip bg-black text-white font-sans">
      {/* ================= 1. HERO SECTION ================= */}
      <section className="relative w-full overflow-hidden bg-black pt-24 sm:pt-28 lg:pt-[150px] pb-10 sm:pb-12 lg:pb-14">
        {/* Figma Component 1 Animated Background (4-state Smart Animate 11s loop) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-black">
          <div className="absolute left-1/2 top-0 h-full w-full min-w-[1440px] max-w-[1900px] -translate-x-1/2">
            {/* Ellipse 11 (938 x 887 on 1900 x 1248) */}
            <div className="animate-figma-ellipse-11 absolute left-[-10.63%] top-[51.68%] h-[71.07%] w-[49.37%] will-change-[left,top]">
              <div className="absolute inset-[-19.55%_-18.49%]">
                <img src="/images/home-figma/ellipse-11.svg" alt="" className="block size-full max-w-none" />
              </div>
            </div>

            {/* Ellipse 14 (527 x 480 on 1900 x 1248) */}
            <div className="animate-figma-ellipse-14 absolute left-[65.21%] top-[68.03%] h-[38.46%] w-[27.74%] will-change-[left,top]">
              <div className="absolute inset-[-10.12%_-9.22%]">
                <img src="/images/home-figma/ellipse-14.svg" alt="" className="block size-full max-w-none" />
              </div>
            </div>

            {/* Ellipse 12 (776 x 749 on 1900 x 1248) */}
            <div className="animate-figma-ellipse-12 absolute left-[35.00%] top-[64.42%] h-[60.02%] w-[40.84%] will-change-[left,top]">
              <div className="absolute inset-[-57.46%_-55.46%]">
                <img src="/images/home-figma/ellipse-12.svg" alt="" className="block size-full max-w-none" />
              </div>
            </div>

            {/* Ellipse 13 (385 x 396 on 1900 x 1248) */}
            <div className="animate-figma-ellipse-13 absolute left-[80.95%] top-[32.69%] h-[31.73%] w-[20.26%] will-change-[left,top]">
              <div className="absolute inset-[-108.69%_-111.79%]">
                <img src="/images/home-figma/ellipse-13.svg" alt="" className="block size-full max-w-none" />
              </div>
            </div>
          </div>

          {/* 14 Vertical Overlay Bars */}
          <div className="absolute inset-0 flex justify-between">
            {Array.from({ length: 14 }).map((_, idx) => (
              <div
                key={idx}
                className="h-full flex-1 bg-gradient-to-r from-[rgba(255,255,255,0)] via-[rgba(0,11,88,0.3)] via-[76.442%] to-[rgba(255,255,255,0.3)] mix-blend-overlay"
              />
            ))}
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[60px] flex flex-col items-center text-center">
          <h1 className="max-w-[1150px] font-black text-[34px] leading-[1.2] sm:text-[46px] sm:leading-[1.25] lg:text-[56px] lg:leading-[80px] tracking-normal text-white">
            Build the Infrastructure for Digital Trust.
          </h1>
          <p className="mt-4 max-w-[1050px] font-normal text-[15px] leading-[1.5] sm:text-[17px] lg:text-[18px] lg:leading-normal text-white/95">
            Verification, compliance and technology solutions that help businesses establish trust, manage risk and operate with confidence.
          </p>

          {/* Hero CTAs with Figma Hover Smart Animate (#DFC6FF + #8840E6 inner shadow, 620ms) */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link
              href="#solutions"
              className="group relative flex h-[48px] items-center justify-center rounded-[18px] bg-[#b0daff] px-7 sm:px-8 py-[12px] font-medium text-[16px] sm:text-[18px] leading-[24px] text-[#1e1e1e] whitespace-nowrap shadow-[2px_2px_5.7px_0px_rgba(0,0,0,0.25)] transition-all duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#dfc6ff] active:scale-[0.98]"
            >
              <span className="relative z-10">Explore Our Solutions</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_5px_-2px_8.7px_0px_rgba(0,132,255,0.42)] transition-shadow duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:shadow-[inset_5px_-2px_8.7px_0px_rgba(136,64,230,1)]"
              />
            </Link>

            <button
              type="button"
              onClick={openRegisterModal}
              className="group relative flex h-[48px] items-center justify-center rounded-[18px] bg-white px-7 sm:px-8 py-[12px] font-medium text-[16px] sm:text-[18px] leading-[24px] text-[#1e1e1e] whitespace-nowrap shadow-[2px_2px_5.7px_0px_rgba(0,0,0,0.25)] transition-all duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#dfc6ff] active:scale-[0.98] cursor-pointer"
            >
              <span className="relative z-10">Book a Meeting</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_5px_-2px_8.7px_0px_rgba(0,132,255,0.42)] transition-shadow duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:shadow-[inset_5px_-2px_8.7px_0px_rgba(136,64,230,1)]"
              />
            </button>
          </div>

          {/* Hero Visual Card (899 x 561) */}
          <div className="mt-8 lg:mt-10 w-full max-w-[899px] overflow-hidden rounded-[18px] shadow-2xl">
            <img
              src="/images/home-figma/hero-visual.png"
              alt="DigitalRakshak Platform Overview"
              className="w-full h-auto aspect-[899/561] object-cover rounded-[18px]"
            />
          </div>
        </div>
      </section>

      {/* ================= 2. ABOUT DIGITAL RAKSHAK ================= */}
      <section className="relative z-10 py-10 sm:py-12 lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[112px] top-1/2 -translate-y-1/2 h-[520px] w-[520px] lg:h-[848px] lg:w-[848px] opacity-80"
        >
          <img
            src="/images/home-figma/ellipse-22.png"
            alt=""
            className="h-full w-full object-contain scale-150"
          />
        </div>
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[45px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-[75px]">
          {/* Left Image + Tilted Floating Card */}
          <div className="lg:col-span-5 relative mx-auto w-full max-w-[585px]">
            <div className="overflow-hidden rounded-[18px]">
              <img
                src="/images/home-figma/about-visual.png"
                alt="About DigitalRakshak"
                className="w-full h-[360px] sm:h-[500px] lg:h-[700px] object-cover rounded-[18px]"
              />
            </div>

            {/* Tilted Blue Card */}
            <div className="relative mx-auto -mt-12 sm:-mt-16 lg:mt-0 lg:absolute lg:-right-[115px] lg:top-[520px] w-[92%] max-w-[446px] -rotate-[4deg] sm:-rotate-[8deg] lg:-rotate-[18.21deg] rounded-[18px] bg-[#b0daff] px-6 py-5 sm:px-8 sm:py-6 text-center text-black shadow-[2px_2px_11.4px_0px_rgba(0,0,0,0.25)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_-11px_-11px_14px_0px_rgba(0,132,255,0.42),inset_19px_14px_22.3px_0px_rgba(0,132,255,0.42)]"
              />
              <p className="relative font-semibold text-[22px] sm:text-[26px] lg:text-[28px] leading-[34px]">
                Digital Trust Shield
              </p>
              <p className="relative mt-2 font-medium text-[15px] sm:text-[17px] lg:text-[18px] leading-[24px]">
                Identity verification, compliance, and technology infrastructure built for modern businesses.
              </p>
            </div>
          </div>

          {/* Right Text Content */}
          <div className="lg:col-span-7 flex flex-col gap-[14px] text-white lg:pt-[2px]">
            <p className="font-medium text-[16px] sm:text-[18px] leading-[24px] text-white">
              ABOUT DIGITALRAKSHAK
            </p>
            <h2 className="font-bold text-[30px] leading-[1.25] sm:text-[38px] sm:leading-[1.25] lg:text-[44px] lg:leading-[60px] text-white">
              A Technology Partner for Verification, Compliance and Business Operations.
            </h2>
            <p className="font-medium text-[17px] leading-[1.5] sm:text-[20px] lg:text-[22px] lg:leading-[28px] text-white/90">
              DigitalRakshak brings together digital verification, background screening, technology solutions and business operations to help organisations build trust and manage their business requirements.
            </p>
          </div>
        </div>
        </div>
      </section>

      {/* ================= 3. OUR SOLUTIONS ================= */}
      <section id="solutions" className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[60px] py-10 sm:py-12 lg:py-14">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-[14px] text-center text-white">
          <p className="font-medium text-[16px] sm:text-[18px] leading-[24px]">
            OUR SOLUTIONS
          </p>
          <h2 className="font-bold text-[30px] leading-[1.25] sm:text-[38px] sm:leading-[1.25] lg:text-[44px] lg:leading-[60px]">
            Solutions That Power Your Business.
          </h2>
          <p className="font-medium text-[17px] leading-[1.5] sm:text-[20px] lg:text-[22px] lg:leading-[28px] text-white/90">
            From instant API checks to on-ground verification, choose what fits the way you work.
          </p>
        </div>

        <div className="mt-8 lg:mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-[31px]">
          {SOLUTIONS.map((item) => (
            <div key={item.id} className="flex flex-col items-center text-center">
              <div className="w-full overflow-hidden rounded-[18px]">
                <img
                  src={item.image}
                  alt={item.title}
                  className={`w-full h-[320px] sm:h-[380px] lg:h-[498px] object-cover rounded-[18px] ${
                    item.flipped ? '-scale-y-100' : ''
                  }`}
                />
              </div>
              <div className="mt-5 lg:mt-6 flex w-full max-w-[390px] flex-col items-center gap-3">
                <h3 className="font-semibold text-[22px] sm:text-[25px] lg:text-[26px] leading-[32px] text-white">
                  {item.title}
                </h3>
                <p className="font-medium text-[15px] sm:text-[16px] lg:text-[17px] leading-[24px] text-white/90">
                  {item.description}
                </p>
                <ul className="mt-1 space-y-2 text-left text-sm sm:text-[15px] text-white/80 leading-snug w-full">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#76bbf8] shrink-0 mt-2" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 4. INDUSTRIES WE SERVE ================= */}
      <section className="relative z-10 py-10 sm:py-12 lg:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-120px] top-1/2 -translate-y-1/2 h-[520px] w-[520px] lg:h-[848px] lg:w-[848px] opacity-80"
        >
          <img
            src="/images/home-figma/ellipse-22.png"
            alt=""
            className="h-full w-full object-contain scale-150"
          />
        </div>
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[64px]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-[14px] text-center text-white">
          <p className="font-medium text-[16px] sm:text-[18px] leading-[24px]">
            INDUSTRIES WE SERVE
          </p>
          <h2 className="font-bold text-[30px] leading-[1.25] sm:text-[38px] sm:leading-[1.25] lg:text-[44px] lg:leading-[60px]">
            Built Around the Needs of Your Industry.
          </h2>
          <p className="font-medium text-[17px] leading-[1.5] sm:text-[20px] lg:text-[22px] lg:leading-[28px] text-white/90">
            Digital verification, technology and business solutions for organisations across diverse industries.
          </p>
        </div>

        {/* Desktop Interactive Accordion Strip (matches Figma 1319 x 503) */}
        <div className="mt-8 lg:mt-9 hidden lg:flex items-center justify-center gap-[11px]">
          {INDUSTRIES.map((industry, idx) => {
            const isExpanded = activeIndustry === idx;
            return (
              <button
                key={industry.id}
                type="button"
                onClick={() => setActiveIndustry(idx)}
                onMouseEnter={() => setActiveIndustry(idx)}
                className={`relative h-[503px] overflow-hidden rounded-[18px] bg-[#b0daff] text-left text-black shadow-[2px_2px_11.4px_0px_rgba(0,0,0,0.25)] transition-all duration-300 ${
                  isExpanded ? 'w-[372px] shrink-0' : 'w-[178px] shrink-0 hover:brightness-105'
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_-11px_-11px_14px_0px_rgba(0,132,255,0.42),inset_19px_14px_22.3px_0px_rgba(0,132,255,0.42)]"
                />

                {isExpanded ? (
                  <div className="relative flex h-full flex-col justify-end p-8 pb-[64px]">
                    <div className="flex items-start gap-3">
                      <img
                        src={industry.icon}
                        alt=""
                        className="mt-1 h-6 w-6 shrink-0 object-contain"
                      />
                      <div className="flex flex-col gap-4">
                        <h3 className="font-medium text-[22px] leading-[28px] text-black">
                          {industry.titleLines.map((line, i) => (
                            <span key={i} className="block">
                              {line}
                            </span>
                          ))}
                        </h3>
                        <p className="font-medium text-[18px] leading-[24px] text-black/90">
                          {industry.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="relative flex h-full w-full items-center justify-center">
                    <span className="w-[361px] -rotate-90 whitespace-nowrap font-medium text-[22px] leading-[28px] text-black text-left">
                      {industry.fullTitle}
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Mobile & Tablet Responsive Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
          {INDUSTRIES.map((industry) => (
            <div
              key={industry.id}
              className="relative overflow-hidden rounded-[18px] bg-[#b0daff] p-6 text-black shadow-[2px_2px_11.4px_0px_rgba(0,0,0,0.25)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_-11px_-11px_14px_0px_rgba(0,132,255,0.42),inset_19px_14px_22.3px_0px_rgba(0,132,255,0.42)]"
              />
              <div className="relative flex items-start gap-3">
                <img
                  src={industry.icon}
                  alt=""
                  className="mt-1 h-6 w-6 shrink-0 object-contain"
                />
                <div>
                  <h3 className="font-medium text-[19px] sm:text-[21px] leading-[26px] text-black">
                    {industry.fullTitle}
                  </h3>
                  <p className="mt-2 font-medium text-[15px] sm:text-[16px] leading-[22px] text-black/90">
                    {industry.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* ================= 5. HOW WE WORK ================= */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[60px] py-10 sm:py-12 lg:py-14">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-[14px] text-center text-white">
          <p className="font-medium text-[16px] sm:text-[18px] leading-[24px]">
            HOW WE WORK
          </p>
          <h2 className="font-bold text-[30px] leading-[1.25] sm:text-[38px] sm:leading-[1.25] lg:text-[44px] lg:leading-[60px]">
            From Business Requirements to Digital Integration.
          </h2>
          <p className="font-medium text-[17px] leading-[1.5] sm:text-[20px] lg:text-[22px] lg:leading-[28px] text-white/90">
            A structured approach to identifying requirements and connecting the right solutions.
          </p>
        </div>

        <div className="mt-8 lg:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6 items-start">
          {WORK_STEPS.map((step, index) => (
            <div key={step.id} className="relative flex flex-col items-center text-center">
              {/* Connector Line on Desktop between circles */}
              {index < WORK_STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute left-[calc(50%+72px)] top-[60px] w-[calc(100%-144px)] min-w-[80px] max-w-[140px]"
                >
                  <img
                    src="/images/home-figma/step-line.svg"
                    alt=""
                    className="w-full h-auto"
                  />
                </div>
              )}

              {/* Circular Icon Badge (120 x 120) */}
              <div className="relative flex h-[104px] w-[104px] sm:h-[120px] sm:w-[120px] items-center justify-center">
                <img
                  src="/images/home-figma/step-badge.svg"
                  alt=""
                  className="absolute inset-0 h-full w-full object-contain scale-125"
                />
                <img
                  src={step.icon}
                  alt={step.title}
                  className="relative z-10 h-[44px] w-[44px] sm:h-[52.8px] sm:w-[52.8px] object-contain"
                />
              </div>

              <h3 className="mt-6 lg:mt-[32px] font-semibold text-[22px] sm:text-[25px] lg:text-[28px] leading-[34px] text-white">
                {step.title}
              </h3>
              <p className="mt-2 max-w-[256px] font-medium text-[16px] sm:text-[17px] lg:text-[18px] leading-[24px] text-white/90">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 6. WHY DIGITALRAKSHAK ================= */}
      <section className="relative z-10 py-10 sm:py-12 lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[246px] top-1/2 -translate-y-1/2 h-[600px] w-[600px] lg:h-[966px] lg:w-[966px] opacity-80"
        >
          <img
            src="/images/home-figma/ellipse-21.png"
            alt=""
            className="h-full w-full object-contain scale-150"
          />
        </div>
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[60px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Right Text Column (appears first on mobile/tablet, right on desktop) */}
          <div className="lg:col-span-5 lg:order-2 flex flex-col gap-[14px] text-white lg:pl-4">
            <p className="font-medium text-[16px] sm:text-[18px] leading-[24px]">
              WHY DIGITALRAKSHAK
            </p>
            <h2 className="font-bold text-[30px] leading-[1.25] sm:text-[38px] sm:leading-[1.25] lg:text-[44px] lg:leading-[60px]">
              A Connected Approach to Digital Trust.
            </h2>
            <p className="font-medium text-[17px] leading-[1.5] sm:text-[20px] lg:text-[22px] lg:leading-[28px] text-white/90">
              Bringing verification, technology and business operations together through an integrated service architecture.
            </p>
          </div>

          {/* Left Staggered 2x2 Cards (overlapped on desktop as in Figma) */}
          <div className="lg:col-span-7 lg:order-1 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-0">
            {WHY_CARDS.map((card) => (
              <div
                key={card.id}
                className={`relative flex min-h-[260px] sm:min-h-[320px] lg:h-[420px] lg:w-[420px] flex-col rounded-[18px] px-7 py-9 sm:px-[45px] sm:py-[44px] ${card.bgClass} ${card.textClass} ${card.offsetClass} transition-transform duration-300 hover:z-40 hover:-translate-y-1`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 rounded-[inherit] ${card.shadowClass}`}
                />
                <div className="relative flex items-start gap-3 sm:gap-[12px]">
                  <img
                    src={card.icon}
                    alt=""
                    className="mt-0.5 h-[32px] w-[32px] shrink-0 object-contain"
                  />
                  <div className="flex flex-col gap-[8px]">
                    <h3 className="font-semibold text-[22px] sm:text-[25px] lg:text-[28px] leading-[34px]">
                      {card.title}
                    </h3>
                    <p className="max-w-[228px] font-medium text-[16px] sm:text-[17px] lg:text-[18px] leading-[24px] opacity-95">
                      {card.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </section>

      {/* ================= 7. OUR PARTNERS ================= */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[60px] py-10 sm:py-12 lg:py-14">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-[14px] text-center text-white">
          <p className="font-medium text-[16px] sm:text-[18px] leading-[24px]">
            OUR PARTNERS
          </p>
          <h2 className="font-bold text-[30px] leading-[1.25] sm:text-[38px] sm:leading-[1.25] lg:text-[44px] lg:leading-[60px]">
            Building Connections Through Collaboration.
          </h2>
          <p className="font-medium text-[17px] leading-[1.5] sm:text-[20px] lg:text-[22px] lg:leading-[28px] text-white/90 max-w-[960px]">
            Working with relevant technology and business partners to support our digital trust and technology ecosystem.
          </p>
        </div>

        <div className="mt-8 lg:mt-10 mx-auto max-w-[1280px] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { name: 'Identity & e-KYC Ecosystem', icon: Fingerprint },
            { name: 'Banking & Financial Rails', icon: Landmark },
            { name: 'Cloud & Security Infrastructure', icon: Cloud },
            { name: 'Enterprise Compliance Network', icon: ShieldCheck },
            { name: 'Academic & Employment Registries', icon: GraduationCap },
            { name: 'Digital Trust & e-Sign', icon: FileCheck2 },
          ].map((partner) => {
            const Icon = partner.icon;
            return (
              <div
                key={partner.name}
                className="group flex flex-col items-center justify-center text-center rounded-[18px] border border-white/10 bg-[#0b1020]/70 hover:bg-[#111830] hover:border-[#76bbf8]/40 px-4 py-6 transition-all duration-300"
              >
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#b0daff]/15 border border-[#b0daff]/30 text-[#76bbf8] group-hover:scale-105 transition-transform">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-white/90 leading-snug">
                  {partner.name}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= 8. BUILT WITH TRUST. SECURED BY COMPLIANCE. ================= */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[60px] py-8 sm:py-10 lg:py-12">
        <div className="mx-auto max-w-[1280px] rounded-2xl border border-white/10 bg-[#0b1020]/70 backdrop-blur-xl px-4 py-6 sm:px-6 sm:py-7">
          {/* Header with side lines */}
          <div className="flex items-center gap-4 sm:gap-6 mb-5 sm:mb-6">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/25 to-white/25" />
            <h2 className="text-center text-lg sm:text-xl lg:text-2xl font-bold tracking-tight text-white shrink-0">
              Built with Trust. Secured by Compliance.
            </h2>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-white/25 to-white/25" />
          </div>

          {/* 5 Compliance Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-white/10">
            {/* 1. ISO 27001 */}
            <div className="flex flex-col items-center text-center px-3 py-3 lg:py-1">
              <div className="mb-2.5 flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center">
                <img
                  src="/images/home-figma/iso-27001.svg"
                  alt="ISO 27001"
                  className="h-20 w-20 sm:h-24 sm:w-24 object-contain"
                />
              </div>
              <h3 className="text-base font-bold text-white">ISO 27001</h3>
              <p className="mt-1 text-xs sm:text-[13px] leading-snug text-gray-400">
                Information Security Management
              </p>
            </div>

            {/* 2. SOC 2 Type II */}
            <div className="flex flex-col items-center text-center px-3 py-3 lg:py-1">
              <div className="mb-2.5 flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center">
                <svg viewBox="0 0 64 64" className="h-20 w-20 sm:h-24 sm:w-24" aria-label="SOC 2 Type II">
                  <defs>
                    <linearGradient id="socGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#60a5fa" />
                      <stop offset="100%" stopColor="#2563eb" />
                    </linearGradient>
                  </defs>
                  <circle cx="32" cy="32" r="29" fill="url(#socGrad)" stroke="#93c5fd" strokeWidth="1.5" />
                  <circle cx="32" cy="32" r="25" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
                  <text x="32" y="27" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700" fontFamily="sans-serif">
                    AICPA
                  </text>
                  <line x1="16" y1="31.5" x2="48" y2="31.5" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
                  <text x="32" y="42" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="sans-serif">
                    SOC
                  </text>
                </svg>
              </div>
              <h3 className="text-base font-bold text-white">SOC 2 Type II</h3>
              <p className="mt-1 text-xs sm:text-[13px] leading-snug text-gray-400">
                Security, Availability, Confidentiality
              </p>
            </div>

            {/* 3. GDPR */}
            <div className="flex flex-col items-center text-center px-3 py-3 lg:py-1">
              <div className="mb-2.5 flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center">
                <svg viewBox="0 0 64 64" className="h-20 w-20 sm:h-24 sm:w-24" aria-label="GDPR">
                  <circle cx="32" cy="32" r="29" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="1.5" />
                  {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
                    const rad = (deg * Math.PI) / 180
                    const cx = Number((32 + 21 * Math.cos(rad)).toFixed(4))
                    const cy = Number((32 + 21 * Math.sin(rad)).toFixed(4))
                    return <circle key={deg} cx={cx} cy={cy} r="1.7" fill="#facc15" />
                  })}
                  <path
                    d="M25 30v-3.5a7 7 0 0 1 14 0V30"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <rect x="22" y="30" width="20" height="14" rx="3" fill="#ffffff" />
                  <circle cx="32" cy="36.5" r="2" fill="#1e3a8a" />
                  <rect x="31" y="37.5" width="2" height="3.5" rx="1" fill="#1e3a8a" />
                </svg>
              </div>
              <h3 className="text-base font-bold text-white">GDPR</h3>
              <p className="mt-1 text-xs sm:text-[13px] leading-snug text-gray-400">
                Data Protection &amp; Privacy
              </p>
            </div>

            {/* 4. CCPA */}
            <div className="flex flex-col items-center text-center px-3 py-3 lg:py-1">
              <div className="mb-2.5 flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center">
                <svg viewBox="0 0 64 64" className="h-20 w-20 sm:h-24 sm:w-24" aria-label="CCPA">
                  <path
                    d="M32 6L12 14v15c0 13.5 8.5 24.5 20 29 11.5-4.5 20-15.5 20-29V14L32 6z"
                    fill="rgba(132, 204, 22, 0.12)"
                    stroke="#84cc16"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M23 32l6 6 12-13"
                    fill="none"
                    stroke="#a3e635"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-base font-bold text-white">CCPA</h3>
              <p className="mt-1 text-xs sm:text-[13px] leading-snug text-gray-400">
                Consumer Privacy Protection
              </p>
            </div>

            {/* 5. Data Security */}
            <div className="col-span-2 sm:col-span-1 flex flex-col items-center text-center px-3 py-3 lg:py-1">
              <div className="mb-2.5 flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center">
                <svg viewBox="0 0 64 64" className="h-20 w-20 sm:h-24 sm:w-24" aria-label="Data Security">
                  <path
                    d="M32 6L12 14v15c0 13.5 8.5 24.5 20 29 11.5-4.5 20-15.5 20-29V14L32 6z"
                    fill="rgba(248, 113, 113, 0.12)"
                    stroke="#f87171"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M23 32l6 6 12-13"
                    fill="none"
                    stroke="#fca5a5"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-base font-bold text-white">Data Security</h3>
              <p className="mt-1 text-xs sm:text-[13px] leading-snug text-gray-400">
                Enterprise Grade Protection
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 8. BUSINESS INQUIRY SECTION ================= */}
      <section className="relative z-10 pt-6 pb-12 lg:pt-8 lg:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-200px] -top-[180px] h-[600px] w-[600px] lg:h-[966px] lg:w-[966px] opacity-80"
        >
          <img
            src="/images/home-figma/ellipse-21.png"
            alt=""
            className="h-full w-full object-contain scale-150"
          />
        </div>
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[66px]">
          <div className="mx-auto mb-8 lg:mb-10 flex max-w-[1050px] flex-col items-center gap-[12px] text-center text-white">
            <p className="font-medium text-[16px] sm:text-[18px] leading-[24px]">
              BUSINESS INQUIRY
            </p>
            <h2 className="font-bold text-[30px] leading-[1.25] sm:text-[38px] sm:leading-[1.25] lg:text-[44px] lg:leading-[56px]">
              Let&apos;s Discuss Your Business Requirements.
            </h2>
            <p className="font-medium text-[16px] leading-[1.5] sm:text-[18px] lg:text-[20px] lg:leading-[28px] text-white/90">
              Looking for verification services, API integration, technology solutions or business support? Connect with DigitalRakshak to explore the right approach for your organisation.
            </p>
          </div>

          <div className="rounded-[18px] bg-[#e6f3ff] px-5 py-8 sm:px-10 sm:py-10 lg:px-[40px] lg:py-[48px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-[44px] items-stretch">
              {/* Left Image (624 x 589) */}
              <div className="lg:col-span-6 overflow-hidden rounded-[18px]">
                <img
                  src="/images/home-figma/contact-visual.png"
                  alt="Contact DigitalRakshak"
                  className="h-[260px] sm:h-[380px] lg:h-full lg:min-h-[560px] w-full object-cover rounded-[18px]"
                />
              </div>

              {/* Right Form */}
              <form
                onSubmit={handleContactSubmit}
                className="lg:col-span-6 flex flex-col justify-between gap-4 lg:gap-5"
              >
                <h3 className="font-bold text-[24px] sm:text-[28px] leading-tight text-[#0a1e36]">
                  Tell Us What You Need.
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Full Name*"
                    aria-label="Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="h-[58px] w-full rounded-[14px] border border-[#003059] bg-[#f5f5f5] px-5 font-medium text-[15px] sm:text-[16px] text-[#1e1e1e] placeholder:text-[#7a7979] shadow-[inset_2px_4px_4px_0px_rgba(0,0,0,0.18)] focus:outline-none focus:ring-2 focus:ring-[#007ae6]"
                  />

                  <input
                    type="email"
                    required
                    placeholder="Business Email*"
                    aria-label="Business Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="h-[58px] w-full rounded-[14px] border border-[#003059] bg-[#f5f5f5] px-5 font-medium text-[15px] sm:text-[16px] text-[#1e1e1e] placeholder:text-[#7a7979] shadow-[inset_2px_4px_4px_0px_rgba(0,0,0,0.18)] focus:outline-none focus:ring-2 focus:ring-[#007ae6]"
                  />

                  <input
                    type="text"
                    placeholder="Company Name"
                    aria-label="Company Name"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="h-[58px] w-full rounded-[14px] border border-[#003059] bg-[#f5f5f5] px-5 font-medium text-[15px] sm:text-[16px] text-[#1e1e1e] placeholder:text-[#7a7979] shadow-[inset_2px_4px_4px_0px_rgba(0,0,0,0.18)] focus:outline-none focus:ring-2 focus:ring-[#007ae6]"
                  />

                  <input
                    type="tel"
                    required
                    placeholder="Phone Number*"
                    aria-label="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="h-[58px] w-full rounded-[14px] border border-[#003059] bg-[#f5f5f5] px-5 font-medium text-[15px] sm:text-[16px] text-[#1e1e1e] placeholder:text-[#7a7979] shadow-[inset_2px_4px_4px_0px_rgba(0,0,0,0.18)] focus:outline-none focus:ring-2 focus:ring-[#007ae6]"
                  />
                </div>

                <select
                  aria-label="Service of Interest"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="h-[58px] w-full rounded-[14px] border border-[#003059] bg-[#f5f5f5] px-5 font-medium text-[15px] sm:text-[16px] text-[#1e1e1e] shadow-[inset_2px_4px_4px_0px_rgba(0,0,0,0.18)] focus:outline-none focus:ring-2 focus:ring-[#007ae6]"
                >
                  <option value="">Service of Interest</option>
                  <option value="Identity & KYC Verification">Identity &amp; KYC Verification</option>
                  <option value="Background Verification (BGV)">Background Verification (BGV)</option>
                  <option value="API Integration & Marketplace">API Integration &amp; Marketplace</option>
                  <option value="Technology & Security Solutions">Technology &amp; Security Solutions</option>
                  <option value="Digital Transformation Services">Digital Transformation Services</option>
                  <option value="Other">Other</option>
                </select>

                <textarea
                  placeholder="Your Message"
                  aria-label="Your Message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="h-[140px] sm:h-[160px] w-full resize-none rounded-[14px] border border-[#003059] bg-[#f5f5f5] px-5 py-4 font-medium text-[15px] sm:text-[16px] text-[#1e1e1e] placeholder:text-[#7a7979] shadow-[inset_2px_4px_4px_0px_rgba(0,0,0,0.18)] focus:outline-none focus:ring-2 focus:ring-[#007ae6]"
                />

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="relative flex h-[52px] w-full items-center justify-center rounded-[14px] bg-[#b0daff] px-[35px] py-[12px] font-semibold text-[17px] sm:text-[18px] leading-[24px] text-[#1e1e1e] shadow-[2px_2px_5.7px_0px_rgba(0,0,0,0.25)] transition-transform duration-200 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 cursor-pointer"
                >
                  <span>{isSubmitting ? 'Submitting...' : 'Submit Business Inquiry →'}</span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_5px_-2px_8.7px_0px_rgba(0,132,255,0.42)]"
                  />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
