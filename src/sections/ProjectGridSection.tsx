import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ProjectGridSectionProps {
  className?: string;
}

const projects = [
  {
    title: 'Newport Harbor Island Resort',
    category: 'Hotel',
    description:
      'Comprehensive renovation of boutique oceanside hotel including lobby, bar, spa, and exterior upgrades.',
    image: '/project_card_1.jpg',
    location: 'Newport, RI',
  },
  {
    title: 'Smith & Wollensky',
    category: 'Restaurant',
    description:
      'Two-story renovation converting existing space into luxury steakhouse with intimate event spaces.',
    image: '/project_card_2.jpg',
    location: 'Boston, MA',
  },
  {
    title: 'Meriel Marina Bay',
    category: 'Multifamily',
    description:
      'Building envelope remediation across 352 luxury waterfront residential units.',
    image: '/project_card_3.jpg',
    location: 'Quincy, MA',
  },
];

const ProjectGridSection = ({ className = '' }: ProjectGridSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        headingRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
            end: 'top 55%',
            scrub: 1,
          },
        }
      );

      // Cards animation
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.project-card');
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { y: 40, opacity: 0, scale: 0.98 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.6,
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'top 60%',
                scrub: 1,
              },
            }
          );

          // Parallax on image
          const img = card.querySelector('.project-card-image');
          if (img) {
            gsap.fromTo(
              img,
              { y: -12 },
              {
                y: 12,
                scrollTrigger: {
                  trigger: card,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 1,
                },
              }
            );
          }
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className={`section-flowing bg-[#0B0F17] py-20 lg:py-32 ${className}`}
    >
      {/* Blueprint Grid */}
      <div className="absolute inset-0 blueprint-grid opacity-30" />

      <div className="relative z-10 px-6 lg:px-[6vw]">
        {/* Heading */}
        <div
          ref={headingRef}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 lg:mb-16"
        >
          <h2
            className="font-display font-bold text-[#F6F7F9] leading-[0.95] tracking-tight"
            style={{ fontSize: 'clamp(32px, 5vw, 72px)' }}
          >
            <span className="block">SELECTED</span>
            <span className="block">WORK</span>
          </h2>
          <p className="mt-4 lg:mt-0 lg:w-[34vw] text-[#A6AFBA] text-base leading-relaxed">
            A few recent projects across hospitality, multifamily, and industrial
            sectors—each delivered with precision and care.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card group cursor-pointer bg-[#0B0F17] border border-white/5 rounded-lg overflow-hidden"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-card-image w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[#0B0F17]/80 backdrop-blur-sm text-[#A6AFBA] text-xs font-mono uppercase tracking-wider rounded">
                    {project.category}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 bg-[#FF6A3D] rounded-full flex items-center justify-center">
                    <ArrowUpRight size={18} className="text-white" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-2 text-[#A6AFBA] text-xs mb-2">
                  <span className="font-mono">{project.location}</span>
                </div>
                <h3 className="font-display font-semibold text-lg text-[#F6F7F9] group-hover:text-[#FF6A3D] transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2 text-[#A6AFBA] text-sm line-clamp-2">
                  {project.description}
                </p>
                <div className="mt-4 flex items-center gap-1 text-[#FF6A3D] text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>View project</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <button className="btn-primary gap-2">
            View All Projects
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectGridSection;
