import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Box, ClipboardList, HardHat, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  className?: string;
}

const services = [
  {
    number: '01',
    title: 'Advanced Technology & Modeling',
    description: 'BIM, 3D coordination, and digital scheduling.',
    fullDescription:
      'We leverage cutting-edge Building Information Modeling (BIM) technology to create detailed 3D representations of your project. Our digital coordination ensures clash detection, accurate quantity takeoffs, and streamlined scheduling for optimal project delivery.',
    icon: Box,
  },
  {
    number: '02',
    title: 'Design-Build',
    description: 'Single-source accountability from concept to closeout.',
    fullDescription:
      'Our design-build approach consolidates design and construction services under one contract. This streamlined process reduces risk, accelerates timelines, and ensures seamless communication from initial concept through final closeout.',
    icon: ClipboardList,
  },
  {
    number: '03',
    title: 'Construction Management',
    description: 'Site leadership, safety, and cost control.',
    fullDescription:
      'Expert on-site leadership ensures your project stays on schedule and within budget. We implement rigorous safety protocols, maintain quality standards, and provide transparent cost management throughout the construction process.',
    icon: HardHat,
  },
];

const ServicesSection = ({ className = '' }: ServicesSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const bracketRef = useRef<SVGSVGElement>(null);
  const [expandedService, setExpandedService] = useState<number | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0-30%)
      scrollTl.fromTo(
        headlineRef.current,
        { x: '-30vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      if (listRef.current) {
        const items = listRef.current.querySelectorAll('.service-item');
        scrollTl.fromTo(
          items,
          { x: '40vw', opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.08, ease: 'none' },
          0
        );
      }

      // Bracket draw-on
      if (bracketRef.current) {
        const path = bracketRef.current.querySelector('path');
        if (path) {
          const length = path.getTotalLength();
          gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
          scrollTl.to(path, { strokeDashoffset: 0, ease: 'none' }, 0.1);
        }
      }

      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      scrollTl.fromTo(
        headlineRef.current,
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      if (listRef.current) {
        const items = listRef.current.querySelectorAll('.service-item');
        scrollTl.fromTo(
          items,
          { x: 0, opacity: 1 },
          { x: '18vw', opacity: 0, ease: 'power2.in', stagger: 0.02 },
          0.7
        );
      }

      if (bracketRef.current) {
        scrollTl.fromTo(
          bracketRef.current,
          { opacity: 1 },
          { opacity: 0, ease: 'power2.in' },
          0.95
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className={`section-pinned bg-[#0B0F17] ${className}`}
    >
      {/* Blueprint Grid */}
      <div className="absolute inset-0 blueprint-grid opacity-50" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col lg:flex-row items-center justify-center px-6 lg:px-[6vw] gap-8 lg:gap-16">
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-display font-bold text-[#F6F7F9] leading-[0.95] tracking-tight lg:w-[40vw]"
          style={{ fontSize: 'clamp(32px, 5vw, 72px)' }}
        >
          <span className="block">OUR</span>
          <span className="block">SERVICES</span>
        </h2>

        {/* Service List with Bracket */}
        <div className="relative lg:w-[40vw]">
          {/* Corner Bracket SVG */}
          <svg
            ref={bracketRef}
            className="absolute -top-4 -left-4 w-8 h-8"
            viewBox="0 0 32 32"
            fill="none"
          >
            <path
              d="M0 32V0H32"
              stroke="#FF6A3D"
              strokeWidth="2"
              opacity="0.7"
            />
          </svg>
          <svg
            className="absolute -bottom-4 -right-4 w-8 h-8"
            viewBox="0 0 32 32"
            fill="none"
          >
            <path
              d="M32 0V32H0"
              stroke="#FF6A3D"
              strokeWidth="2"
              opacity="0.7"
            />
          </svg>

          <div ref={listRef} className="space-y-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="service-item border-b border-white/10 pb-6"
                >
                  <button
                    onClick={() =>
                      setExpandedService(
                        expandedService === index ? null : index
                      )
                    }
                    className="w-full text-left group"
                  >
                    <div className="flex items-start gap-4">
                      <span className="font-mono text-sm text-[#FF6A3D]">
                        {service.number}
                      </span>
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <Icon
                            size={20}
                            className="text-[#A6AFBA] group-hover:text-[#FF6A3D] transition-colors"
                          />
                          <h3 className="font-display font-semibold text-lg text-[#F6F7F9] group-hover:text-[#FF6A3D] transition-colors">
                            {service.title}
                          </h3>
                        </div>
                        <p className="mt-2 text-[#A6AFBA] text-sm">
                          {service.description}
                        </p>
                      </div>
                      <ArrowRight
                        size={18}
                        className={`text-[#A6AFBA] transition-transform duration-300 ${
                          expandedService === index ? 'rotate-90' : ''
                        }`}
                      />
                    </div>
                  </button>

                  {/* Expanded Content */}
                  {expandedService === index && (
                    <div className="mt-4 pl-12 pr-4 animate-in slide-in-from-top-2 duration-200">
                      <p className="text-[#A6AFBA] text-sm leading-relaxed">
                        {service.fullDescription}
                      </p>
                      <button
                        onClick={() => setExpandedService(null)}
                        className="mt-3 inline-flex items-center gap-1 text-xs text-[#FF6A3D] hover:text-[#ff855e]"
                      >
                        <X size={14} />
                        Close
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <button
            onClick={() =>
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="mt-8 inline-flex items-center gap-2 text-[#FF6A3D] hover:text-[#ff855e] transition-colors link-underline"
          >
            See capabilities
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
