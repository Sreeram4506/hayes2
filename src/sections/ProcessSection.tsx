import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageSquare, ClipboardCheck, Box, HardHat, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ProcessSectionProps {
  className?: string;
}

const steps = [
  {
    number: '01',
    title: 'Consultation',
    description: 'Define scope, budget, and schedule.',
    fullDescription:
      'We begin with an in-depth consultation to understand your vision, requirements, and constraints. Together we establish clear project goals, budget parameters, and timeline expectations.',
    icon: MessageSquare,
  },
  {
    number: '02',
    title: 'Planning',
    description: 'Preconstruction, permits, and logistics.',
    fullDescription:
      'Our team handles all preconstruction activities including site analysis, permit acquisition, and logistical planning. We identify potential challenges early and develop mitigation strategies.',
    icon: ClipboardCheck,
  },
  {
    number: '03',
    title: 'Design & Modeling',
    description: 'BIM coordination and constructability reviews.',
    fullDescription:
      'Using advanced BIM technology, we create detailed 3D models for coordination and clash detection. Constructability reviews ensure designs are practical and cost-effective to build.',
    icon: Box,
  },
  {
    number: '04',
    title: 'Construction',
    description: 'Site execution with safety-first leadership.',
    fullDescription:
      'Our experienced site teams execute the build with meticulous attention to quality and safety. Regular progress updates keep you informed throughout the construction phase.',
    icon: HardHat,
  },
  {
    number: '05',
    title: 'Completion',
    description: 'Closeout, commissioning, and handoff.',
    fullDescription:
      'We ensure a smooth closeout with thorough inspections, commissioning, and documentation handoff. Our warranty support continues long after project completion.',
    icon: CheckCircle,
  },
];

const ProcessSection = ({ className = '' }: ProcessSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const [expandedStep, setExpandedStep] = useState<number | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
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

      scrollTl.fromTo(
        timelineRef.current,
        { scaleY: 0 },
        { scaleY: 1, transformOrigin: 'top', ease: 'none' },
        0.06
      );

      if (stepsRef.current) {
        const stepItems = stepsRef.current.querySelectorAll('.step-item');
        stepItems.forEach((step, index) => {
          const isLeft = index % 2 === 0;
          scrollTl.fromTo(
            step,
            { x: isLeft ? '-18vw' : '18vw', opacity: 0 },
            { x: 0, opacity: 1, ease: 'none' },
            0.1 + index * 0.04
          );
        });
      }

      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      scrollTl.fromTo(
        headlineRef.current,
        { y: 0, opacity: 1 },
        { y: '-8vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      if (stepsRef.current) {
        const stepItems = stepsRef.current.querySelectorAll('.step-item');
        stepItems.forEach((step, index) => {
          const isLeft = index % 2 === 0;
          scrollTl.fromTo(
            step,
            { x: 0, opacity: 1 },
            { x: isLeft ? '-10vw' : '10vw', opacity: 0, ease: 'power2.in' },
            0.72 + index * 0.02
          );
        });
      }

      scrollTl.fromTo(
        timelineRef.current,
        { scaleY: 1 },
        { scaleY: 0, transformOrigin: 'bottom', ease: 'power2.in' },
        0.85
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className={`section-pinned bg-[#0B0F17] ${className}`}
    >
      {/* Blueprint Grid */}
      <div className="absolute inset-0 blueprint-grid opacity-50" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6 lg:px-[6vw]">
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-display font-bold text-[#F6F7F9] leading-[0.95] tracking-tight mb-8 lg:mb-0"
          style={{ fontSize: 'clamp(32px, 5vw, 72px)' }}
        >
          <span className="block">OUR</span>
          <span className="block">PROCESS</span>
        </h2>

        {/* Timeline */}
        <div className="relative mt-8 lg:mt-0 lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:top-[18vh] lg:h-[64vh]">
          {/* Vertical Line */}
          <div
            ref={timelineRef}
            className="absolute left-4 lg:left-1/2 lg:-translate-x-1/2 top-0 w-px h-full timeline-line origin-top"
          />

          {/* Steps */}
          <div ref={stepsRef} className="space-y-6 lg:space-y-0 pl-10 lg:pl-0">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isLeft = index % 2 === 0;
              const isExpanded = expandedStep === index;

              return (
                <div
                  key={index}
                  className={`step-item relative lg:absolute lg:w-[35vw] ${
                    isLeft ? 'lg:left-0 lg:-translate-x-[calc(100%+2rem)]' : 'lg:right-0 lg:translate-x-[calc(100%+2rem)]'
                  }`}
                  style={{ top: `${index * 12}vh` }}
                >
                  {/* Dot on timeline */}
                  <div
                    className={`absolute left-[-26px] lg:left-1/2 lg:-translate-x-1/2 w-3 h-3 rounded-full border-2 transition-colors cursor-pointer ${
                      isExpanded
                        ? 'bg-[#FF6A3D] border-[#FF6A3D]'
                        : 'bg-[#0B0F17] border-[#A6AFBA] hover:border-[#FF6A3D]'
                    }`}
                    onClick={() =>
                      setExpandedStep(isExpanded ? null : index)
                    }
                  />

                  {/* Content */}
                  <button
                    onClick={() => setExpandedStep(isExpanded ? null : index)}
                    className="text-left w-full group"
                  >
                    <div className="flex items-center gap-3 mb-1">
                      <Icon
                        size={18}
                        className="text-[#A6AFBA] group-hover:text-[#FF6A3D] transition-colors"
                      />
                      <span className="font-mono text-sm text-[#FF6A3D]">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="font-display font-semibold text-lg text-[#F6F7F9] group-hover:text-[#FF6A3D] transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-[#A6AFBA] text-sm mt-1">
                      {step.description}
                    </p>

                    {/* Expanded Content */}
                    {isExpanded && (
                      <div className="mt-4 p-4 bg-white/5 rounded-lg animate-in slide-in-from-top-2 duration-200">
                        <p className="text-[#A6AFBA] text-sm leading-relaxed">
                          {step.fullDescription}
                        </p>
                      </div>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
