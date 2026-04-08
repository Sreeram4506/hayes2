import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Linkedin, Twitter, Facebook } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FooterSectionProps {
  className?: string;
}

const FooterSection = ({ className = '' }: FooterSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        logoRef.current,
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: logoRef.current,
            start: 'top 90%',
            end: 'top 70%',
            scrub: 1,
          },
        }
      );

      if (linksRef.current) {
        const columns = linksRef.current.querySelectorAll('.footer-column');
        columns.forEach((column, index) => {
          gsap.fromTo(
            column,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              delay: index * 0.1,
              scrollTrigger: {
                trigger: column,
                start: 'top 90%',
                end: 'top 70%',
                scrub: 1,
              },
            }
          );
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const footerLinks = [
    {
      title: 'Services',
      links: [
        { label: 'Design-Build', id: 'services' },
        { label: 'Construction Management', id: 'services' },
        { label: 'Preconstruction', id: 'services' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', id: 'about' },
        { label: 'Our Process', id: 'process' },
        { label: 'Careers', id: 'careers' },
      ],
    },
    {
      title: 'Connect',
      links: [
        { label: 'Projects', id: 'projects' },
        { label: 'Contact', id: 'contact' },
        { label: 'News', id: 'testimonials' },
      ],
    },
  ];

  return (
    <footer
      ref={sectionRef}
      className={`section-flowing bg-[#0B0F17] pt-16 pb-24 lg:pb-16 ${className}`}
    >
      {/* Blueprint Grid */}
      <div className="absolute inset-0 blueprint-grid opacity-30" />

      <div className="relative z-10 px-6 lg:px-[6vw]">
        {/* Logo */}
        <div ref={logoRef} className="text-center mb-12">
          <h3 className="font-display font-bold text-3xl lg:text-4xl text-[#F6F7F9]">
            Haynes Group
          </h3>
          <p className="mt-2 text-[#A6AFBA] text-sm">
            Building the future of commercial spaces
          </p>
        </div>

        {/* Links */}
        <div
          ref={linksRef}
          className="grid grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 max-w-3xl mx-auto mb-12"
        >
          {footerLinks.map((column, index) => (
            <div key={index} className="footer-column">
              <h4 className="font-mono text-xs tracking-[0.12em] text-[#A6AFBA] uppercase mb-4">
                {column.title}
              </h4>
              <ul className="space-y-2">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className="text-[#F6F7F9] text-sm hover:text-[#FF6A3D] transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
          <p className="text-[#A6AFBA] text-xs">
            © 2026 Haynes Group. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/company/haynes-capital/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#A6AFBA] hover:text-[#FF6A3D] hover:bg-white/10 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="https://x.com/thehaynesgroup"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#A6AFBA] hover:text-[#FF6A3D] hover:bg-white/10 transition-colors"
              aria-label="Twitter"
            >
              <Twitter size={18} />
            </a>
            <a
              href="https://www.facebook.com/TheHaynesGroup/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#A6AFBA] hover:text-[#FF6A3D] hover:bg-white/10 transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
