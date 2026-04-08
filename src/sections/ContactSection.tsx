import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  className?: string;
}

const ContactSection = ({ className = '' }: ContactSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: '',
    message: '',
  });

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
        imageRef.current,
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        panelRef.current,
        { x: '60vw' },
        { x: 0, ease: 'none' },
        0
      );

      if (contentRef.current) {
        const headline = contentRef.current.querySelector('h2');
        const form = contentRef.current.querySelector('form');

        scrollTl.fromTo(
          headline,
          { y: '10vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.1
        );

        scrollTl.fromTo(
          form,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.18
        );
      }

      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      scrollTl.fromTo(
        contentRef.current,
        { y: 0, opacity: 1 },
        { y: '-6vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        imageRef.current,
        { x: 0 },
        { x: '-6vw', ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        panelRef.current,
        { x: 0 },
        { x: '6vw', ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        company: '',
        projectType: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`section-pinned ${className}`}
    >
      {/* Left Image Panel */}
      <div
        ref={imageRef}
        className="absolute left-0 top-0 w-full lg:w-[50vw] h-[35vh] lg:h-full z-0"
      >
        <img
          src="/contact_aerial.jpg"
          alt="Construction Site"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0B0F17]/50 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F2F2F2] to-transparent lg:hidden" />
      </div>

      {/* Right Panel */}
      <div
        ref={panelRef}
        className="absolute right-0 top-[30vh] lg:top-0 w-full lg:w-[50vw] h-[70vh] lg:h-full bg-[#F2F2F2] z-[1]"
      />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 h-full flex items-center px-6 lg:px-0 lg:pl-[56vw] lg:pr-[6vw]"
      >
        <div className="w-full max-w-[500px]">
          <span className="font-mono text-xs tracking-[0.12em] text-[#4A5568] uppercase">
            Contact
          </span>

          <h2
            className="mt-4 font-display font-bold text-[#0B0F17] leading-[0.95] tracking-tight"
            style={{ fontSize: 'clamp(24px, 3.5vw, 48px)' }}
          >
            <span className="block">LET'S TALK</span>
            <span className="block">ABOUT YOUR</span>
            <span className="block">NEXT PROJECT</span>
          </h2>

          <p className="mt-4 text-[#4A5568] text-sm leading-relaxed">
            Tell us what you're building. We'll respond within one business day.
          </p>

          {isSubmitted ? (
            <div className="mt-8 p-6 bg-green-50 rounded-lg flex items-center gap-3">
              <CheckCircle size={24} className="text-green-600" />
              <div>
                <div className="font-semibold text-green-800">
                  Message sent successfully!
                </div>
                <div className="text-green-600 text-sm">
                  We'll be in touch soon.
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white border border-[#0B0F17]/10 rounded text-[#0B0F17] placeholder:text-[#4A5568]/60 focus:outline-none focus:border-[#FF6A3D]/50 transition-colors text-sm"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white border border-[#0B0F17]/10 rounded text-[#0B0F17] placeholder:text-[#4A5568]/60 focus:outline-none focus:border-[#FF6A3D]/50 transition-colors text-sm"
                />
              </div>
              <input
                type="text"
                name="company"
                placeholder="Company"
                value={formData.company}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white border border-[#0B0F17]/10 rounded text-[#0B0F17] placeholder:text-[#4A5568]/60 focus:outline-none focus:border-[#FF6A3D]/50 transition-colors text-sm"
              />
              <select
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white border border-[#0B0F17]/10 rounded text-[#0B0F17] focus:outline-none focus:border-[#FF6A3D]/50 transition-colors text-sm appearance-none cursor-pointer"
              >
                <option value="">Project Type</option>
                <option value="commercial">Commercial</option>
                <option value="industrial">Industrial</option>
                <option value="hospitality">Hospitality</option>
                <option value="multifamily">Multifamily</option>
                <option value="healthcare">Healthcare</option>
                <option value="other">Other</option>
              </select>
              <textarea
                name="message"
                placeholder="Tell us about your project..."
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 bg-white border border-[#0B0F17]/10 rounded text-[#0B0F17] placeholder:text-[#4A5568]/60 focus:outline-none focus:border-[#FF6A3D]/50 transition-colors text-sm resize-none"
              />
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#FF6A3D] text-white font-medium rounded hover:bg-[#e55f35] transition-colors"
              >
                Send message
                <Send size={16} />
              </button>
            </form>
          )}

          {/* Contact Info */}
          <div className="mt-8 pt-6 border-t border-[#0B0F17]/10">
            <div className="flex flex-wrap gap-4 text-sm">
              <a
                href="tel:5082309494"
                className="flex items-center gap-2 text-[#4A5568] hover:text-[#0B0F17] transition-colors"
              >
                <Phone size={14} />
                <span className="font-mono">508.230.9494</span>
              </a>
              <a
                href="mailto:info@haynesgroupinc.com"
                className="flex items-center gap-2 text-[#4A5568] hover:text-[#0B0F17] transition-colors"
              >
                <Mail size={14} />
                <span className="font-mono">info@haynesgroupinc.com</span>
              </a>
            </div>
            <div className="mt-2 flex items-center gap-2 text-[#4A5568] text-sm">
              <MapPin size={14} />
              <span className="font-mono">
                385 West St. West Bridgewater, MA 02379
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
