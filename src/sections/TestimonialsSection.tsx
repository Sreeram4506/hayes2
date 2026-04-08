import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface TestimonialsSectionProps {
  className?: string;
}

const testimonials = [
  {
    quote:
      "We can't imagine a better team to have worked with on this project. From technical expertise to brilliant project management, creativity, passion, and craftsmanship—they delivered beyond our expectations.",
    author: 'Henry Manice',
    role: 'Co-Owner, Mighty Squirrel Brewery & Taproom',
    rating: 5,
  },
  {
    quote:
      'They kept us informed, on budget, and ahead of schedule—without compromising quality. The attention to detail and proactive communication made all the difference.',
    author: 'Sarah Mitchell',
    role: 'Director of Facilities, Medical Device Firm',
    rating: 5,
  },
  {
    quote:
      'Haynes treats every project like it\'s their own property. Their commitment to excellence and client satisfaction is unmatched in the industry.',
    author: 'Michael Chen',
    role: 'VP of Development, Multifamily',
    rating: 5,
  },
];

const TestimonialsSection = ({ className = '' }: TestimonialsSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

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
        const cards = cardsRef.current.querySelectorAll('.testimonial-card');
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'top 60%',
                scrub: 1,
              },
            }
          );
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className={`section-flowing bg-[#F2F2F2] py-20 lg:py-32 ${className}`}
    >
      <div className="relative z-10 px-6 lg:px-[6vw]">
        {/* Heading */}
        <div ref={headingRef} className="mb-12 lg:mb-16">
          <h2
            className="font-display font-bold text-[#0B0F17] leading-[0.95] tracking-tight"
            style={{ fontSize: 'clamp(32px, 5vw, 72px)' }}
          >
            <span className="block">WHAT OUR</span>
            <span className="block">CLIENTS ARE SAYING</span>
          </h2>
        </div>

        {/* Testimonials */}
        <div ref={cardsRef} className="relative">
          {/* Desktop: All cards visible */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="testimonial-card bg-white rounded-lg p-8 shadow-sm"
              >
                <Quote size={32} className="text-[#FF6A3D] mb-4" />
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="text-[#FF6A3D] fill-[#FF6A3D]"
                    />
                  ))}
                </div>
                <p className="text-[#4A5568] text-base leading-relaxed mb-6">
                  "{testimonial.quote}"
                </p>
                <div>
                  <div className="font-display font-semibold text-[#0B0F17]">
                    {testimonial.author}
                  </div>
                  <div className="text-[#4A5568] text-sm">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile: Carousel */}
          <div className="lg:hidden">
            <div className="testimonial-card bg-white rounded-lg p-6 shadow-sm">
              <Quote size={28} className="text-[#FF6A3D] mb-4" />
              <div className="flex gap-1 mb-4">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="text-[#FF6A3D] fill-[#FF6A3D]"
                  />
                ))}
              </div>
              <p className="text-[#4A5568] text-base leading-relaxed mb-6">
                "{testimonials[currentIndex].quote}"
              </p>
              <div>
                <div className="font-display font-semibold text-[#0B0F17]">
                  {testimonials[currentIndex].author}
                </div>
                <div className="text-[#4A5568] text-sm">
                  {testimonials[currentIndex].role}
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                onClick={prevTestimonial}
                className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-[#0B0F17] hover:bg-[#0B0F17] hover:text-white transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentIndex
                        ? 'bg-[#FF6A3D]'
                        : 'bg-[#0B0F17]/20'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={nextTestimonial}
                className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-[#0B0F17] hover:bg-[#0B0F17] hover:text-white transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
