import React, { useState, useEffect } from 'react';
import { useDarkMode } from '../context/DarkModeContext';
import api from '../utils/api';

const MarqueeTestimonials = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { darkMode } = useDarkMode();
  const [testimonials, setTestimonials] = useState([]);
  
  useEffect(() => {
    // Trigger animation after component mounts
    setIsVisible(true);
  }, []);

  const fallbackTestimonials = [
    {
      quote:
        "The content is highly structured, with practical examples and resources. Whether you're new or sharpening your skills, this provides everything you need.",
      name: 'Sandeep H.',
      title: 'Digital Marketing Strategist',
      initials: 'SH',
      color: 'bg-blue-500',
      rating: 5,
    },
    {
      quote: 'Udemy gives you the ability to be persistent. I learned exactly what I needed to know in the real world. It helped me land a new role.',
      name: 'William Wachlin',
      title: 'Partner Account Manager at AWS',
      initials: 'WW',
      color: 'bg-green-500',
      rating: 5,
    },
    {
      quote: 'Udemy was truly a game-changer and a great guide for me as we brought Dimensional to life.',
      name: 'Alvin Lim',
      title: 'CTO at Dimensional',
      initials: 'AL',
      color: 'bg-purple-500',
      rating: 5,
    },
    {
      quote: 'The courses are comprehensive and well-structured. I was able to transition careers thanks to what I learned here.',
      name: 'Maria Garcia',
      title: 'Frontend Developer',
      initials: 'MG',
      color: 'bg-pink-500',
      rating: 5,
    },
    {
      quote: 'Best investment in my career. The practical knowledge helped me get promoted within 6 months.',
      name: 'James Wilson',
      title: 'Senior Product Manager',
      initials: 'JW',
      color: 'bg-indigo-500',
      rating: 5,
    },
    {
      quote: 'The instructors are top-notch and the content is always up-to-date with industry standards.',
      name: 'Lisa Chen',
      title: 'UX Designer',
      initials: 'LC',
      color: 'bg-orange-500',
      rating: 5,
    },
    {
      quote: 'Amazing learning experience! The practical approach helped me understand complex concepts easily.',
      name: 'David Kumar',
      title: 'Software Engineer',
      initials: 'DK',
      color: 'bg-teal-500',
      rating: 5,
    },
    {
      quote: 'Perfect for busy professionals. I could learn at my own pace and apply knowledge immediately.',
      name: 'Sarah Johnson',
      title: 'Marketing Manager',
      initials: 'SJ',
      color: 'bg-red-500',
      rating: 5,
    },
  ];

  const getInitials = (name) => {
    const parts = String(name || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (parts.length === 0) return 'NA';
    const first = parts[0]?.[0] || '';
    const second = parts.length > 1 ? parts[parts.length - 1]?.[0] || '' : parts[0]?.[1] || '';
    return `${first}${second}`.toUpperCase();
  };

  const clampRating = (rating) => {
    const n = Number(rating);
    if (Number.isNaN(n)) return 5;
    return Math.max(0, Math.min(5, Math.round(n)));
  };

  const normalizeTestimonials = (data) => {
    const palette = [
      'bg-blue-500',
      'bg-green-500',
      'bg-purple-500',
      'bg-pink-500',
      'bg-indigo-500',
      'bg-orange-500',
      'bg-teal-500',
      'bg-red-500',
    ];

    return data
      .filter((t) => t && t.is_active !== false)
      .map((t, index) => {
        const name = t.name || 'Anonymous';
        return {
          id: t.id,
          quote: t.review_text || '',
          name,
          title: t.profile || 'Student',
          initials: getInitials(name),
          color: palette[index % palette.length],
          rating: clampRating(t.rating),
          image: t.image || null,
        };
      })
      .filter((t) => t.quote);
  };

  useEffect(() => {
    let isActive = true;
    (async () => {
      try {
        const res = await api.get('/site/testimonials/');
        const data = Array.isArray(res.data) ? res.data : [];
        const normalized = normalizeTestimonials(data);
        if (!isActive) return;
        setTestimonials(normalized.length > 0 ? normalized : fallbackTestimonials);
      } catch {
        if (!isActive) return;
        setTestimonials(fallbackTestimonials);
      }
    })();
    return () => {
      isActive = false;
    };
  }, []);

  // Split testimonials into two rows
  const topRowTestimonials = testimonials.slice(0, Math.ceil(testimonials.length / 2));
  const bottomRowTestimonials = testimonials.slice(Math.ceil(testimonials.length / 2));

  // Duplicate arrays for seamless loop
  const duplicatedTopRow = [...topRowTestimonials, ...topRowTestimonials];
  const duplicatedBottomRow = [...bottomRowTestimonials, ...bottomRowTestimonials];

  const TestimonialCard = ({ testimonial }) => (
    <div className={`flex-shrink-0 w-80 mx-4 rounded-xl p-6 shadow-lg border transition-colors duration-300 hover:-translate-y-1 ${
      darkMode 
        ? 'bg-dark-card border-dark-border hover:shadow-xl-dark' 
        : 'bg-light-card border-light-border hover:shadow-xl'
    }`}>
      <div className="flex items-center mb-4">
        {testimonial.image ? (
          <img
            src={testimonial.image}
            alt={testimonial.name}
            className="w-10 h-10 rounded-full object-cover border border-white/20"
            loading="lazy"
          />
        ) : (
          <div className={`w-10 h-10 rounded-full ${testimonial.color} text-white flex items-center justify-center font-bold text-sm`}>
            {testimonial.initials}
          </div>
        )}
        <div className="ml-3">
          <h4 className={`font-semibold text-sm transition-colors duration-300 ${
            darkMode ? 'text-light-text' : 'text-dark-text'
          }`}>
            {testimonial.name}
          </h4>
          <p className={`text-xs transition-colors duration-300 ${
            darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            {testimonial.title}
          </p>
        </div>
      </div>
      <p className={`text-sm leading-relaxed line-clamp-4 transition-colors duration-300 ${
        darkMode ? 'text-gray-300' : 'text-gray-700'
      }`}>
        "{testimonial.quote}"
      </p>
      <div className="mt-4 flex items-center">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-4 h-4 fill-current ${
              i < (testimonial.rating ?? 5)
                ? 'text-yellow-400'
                : darkMode
                  ? 'text-gray-600'
                  : 'text-gray-300'
            }`}
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    </div>
  );

  return (
    <section className={`w-full py-16 overflow-hidden transition-colors duration-300 ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 to-gray-800' 
        : 'bg-gradient-to-br from-gray-50 to-white'
    }`} style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Google Font Import */}
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <style>{`
        @keyframes marqueeRight {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        @keyframes marqueeLeft {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }
        
        .marquee-right {
          animation: marqueeRight 40s linear infinite;
          display: flex;
          width: max-content;
        }
        
        .marquee-left {
          animation: marqueeLeft 40s linear infinite;
          display: flex;
          width: max-content;
        }
        
        .marquee-container:hover .marquee-right,
        .marquee-container:hover .marquee-left {
          animation-play-state: paused;
        }
        
        .hover\:shadow-xl-dark:hover {
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2);
        }
      `}</style>

      <div className="text-center mb-12 sm:mb-16 md:mb-20">
        <h2 className={`font-inter font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 transition-all duration-700 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        } ${darkMode ? 'text-light-text' : 'text-dark-text'}`} style={{ transitionDelay: '200ms' }}>
          What Our <span className="text-blue-600">Students</span> Say
        </h2>
        <p className={`text-base sm:text-lg max-w-2xl mx-auto transition-all duration-700 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        } ${darkMode ? 'text-gray-400' : 'text-gray-600'}`} style={{ transitionDelay: '400ms' }}>
          Discover inspiration and insights through recent reviews from our students
        </p>
      </div>

      <div className="space-y-8">
        {/* Top Row - Moving Right */}
        <div className="marquee-container overflow-hidden">
          <div className="flex marquee-right">
            {duplicatedTopRow.map((testimonial, index) => (
              <TestimonialCard key={`top-${testimonial?.id ?? index}-${index}`} testimonial={testimonial} />
            ))}
          </div>
        </div>

        {/* Bottom Row - Moving Left */}
        <div className="marquee-container overflow-hidden">
          <div className="flex marquee-left">
            {duplicatedBottomRow.map((testimonial, index) => (
              <TestimonialCard key={`bottom-${testimonial?.id ?? index}-${index}`} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarqueeTestimonials;
