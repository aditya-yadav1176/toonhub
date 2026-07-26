import { useState, useEffect, useCallback, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

type Role = 'center' | 'left' | 'right' | 'back';

const IMAGES = [
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/1.02464a56.png', bg: '#F4845F', alt: 'Toonhub Figurine 1 - Orange' },
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/2.b977faab.png', bg: '#6BBF7A', alt: 'Toonhub Figurine 2 - Green' },
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/3.4df853b4.png', bg: '#E882B4', alt: 'Toonhub Figurine 3 - Pink' },
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/4.4457fbce.png', bg: '#6EB5FF', alt: 'Toonhub Figurine 4 - Blue' },
];

const BASE_TRANSITION = 'transform 650ms cubic-bezier(0.4,0,0.2,1), filter 650ms cubic-bezier(0.4,0,0.2,1), opacity 650ms cubic-bezier(0.4,0,0.2,1), left 650ms cubic-bezier(0.4,0,0.2,1), height 650ms cubic-bezier(0.4,0,0.2,1), bottom 650ms cubic-bezier(0.4,0,0.2,1)';
const WILL_CHANGE = 'transform, filter, opacity';

const getStyleForRole = (role: Role, isMobile: boolean): React.CSSProperties => {
  switch (role) {
    case 'center':
      return {
        transform: `translateX(-50%) scale(${isMobile ? 1.25 : 1.68})`,
        filter: 'blur(0px)',
        opacity: 1,
        zIndex: 20,
        left: '50%',
        height: isMobile ? '60%' : '92%',
        bottom: isMobile ? '22%' : '0%',
        transition: BASE_TRANSITION,
        willChange: WILL_CHANGE,
      };
    case 'left':
      return {
        transform: 'translateX(-50%) scale(1)',
        filter: 'blur(2px)',
        opacity: 0.85,
        zIndex: 10,
        left: isMobile ? '20%' : '30%',
        height: isMobile ? '16%' : '28%',
        bottom: isMobile ? '32%' : '12%',
        transition: BASE_TRANSITION,
        willChange: WILL_CHANGE,
      };
    case 'right':
      return {
        transform: 'translateX(-50%) scale(1)',
        filter: 'blur(2px)',
        opacity: 0.85,
        zIndex: 10,
        left: isMobile ? '80%' : '70%',
        height: isMobile ? '16%' : '28%',
        bottom: isMobile ? '32%' : '12%',
        transition: BASE_TRANSITION,
        willChange: WILL_CHANGE,
      };
    case 'back':
      return {
        transform: 'translateX(-50%) scale(1)',
        filter: 'blur(4px)',
        opacity: 1,
        zIndex: 5,
        left: '50%',
        height: isMobile ? '13%' : '22%',
        bottom: isMobile ? '32%' : '12%',
        transition: BASE_TRANSITION,
        willChange: WILL_CHANGE,
      };
  }
};

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMobile, setIsMobile] = useState(() => 
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 639px)').matches : false
  );

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartRef = useRef<number | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 639px)');
    const handleChange = (e: MediaQueryListEvent | MediaQueryList) => setIsMobile(e.matches);
    handleChange(mediaQuery);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    IMAGES.forEach(img => {
      const image = new Image();
      image.src = img.src;
      image.decode?.().catch(() => {});
    });
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const navigate = useCallback((direction: 'next' | 'prev') => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex(prev => direction === 'next' ? (prev + 1) % 4 : (prev + 3) % 4);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setIsAnimating(false);
    }, 650);
  }, [isAnimating]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') navigate('prev');
      if (e.key === 'ArrowRight') navigate('next');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartRef.current;
    if (Math.abs(deltaX) > 40) {
      navigate(deltaX > 0 ? 'prev' : 'next');
    }
    touchStartRef.current = null;
  };

  const getRole = (index: number): Role => {
    if (index === activeIndex) return 'center';
    if (index === (activeIndex + 3) % 4) return 'left';
    if (index === (activeIndex + 1) % 4) return 'right';
    return 'back';
  };

  return (
    <div 
      className="relative w-full overflow-hidden font-inter select-none" 
      style={{
        backgroundColor: IMAGES[activeIndex].bg,
        transition: 'background-color 650ms cubic-bezier(0.4,0,0.2,1)'
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative w-full h-screen overflow-hidden">
        
        <div 
          className="absolute inset-0 pointer-events-none z-50 opacity-40 bg-noise" 
        />

        <div 
          className="absolute inset-x-0 flex items-center justify-center pointer-events-none select-none z-2 top-[18%] font-anton text-[clamp(90px,28vw,380px)] font-black text-white opacity-25 leading-none uppercase tracking-[-0.02em] whitespace-nowrap"
        >
          3D SHAPE
        </div>

        <div 
          className="absolute top-6 left-4 sm:left-8 text-xs font-semibold uppercase text-white z-60 opacity-90 tracking-[0.18em]"
        >
          TOONHUB
        </div>

        <div className="absolute inset-0 z-3">
          {IMAGES.map((img, index) => {
            const role = getRole(index);
            const style = getStyleForRole(role, isMobile);
            
            return (
              <div 
                key={img.src}
                className="absolute"
                style={{
                  aspectRatio: '0.6 / 1',
                  ...style
                }}
              >
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  draggable={false}
                  className={index % 2 === 0 ? "figure-animate-up" : "figure-animate-down"}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    objectPosition: 'bottom center',
                    animationDelay: `${index * 150}ms, ${index * 150 + 800}ms`
                  }}
                />
              </div>
            );
          })}
        </div>

        <div 
          className="absolute bottom-6 left-4 sm:bottom-20 sm:left-24 z-60 max-w-[320px]" 
        >
          <p 
            className="mb-2 sm:mb-3 text-base sm:text-[22px] font-bold uppercase text-white opacity-95 tracking-[0.02em]"
          >
            TOONHUB FIGURINES
          </p>
          <p 
            className="hidden sm:block text-xs sm:text-sm text-white mb-4 sm:mb-5 opacity-85 leading-[1.6]"
          >
            The artwork is stunning, shipped fully prepared. The finish is a vision, the 3D craft is flawless. Many thanks! Wishing you the win. Order now.
          </p>
          
          <div className="flex gap-4">
            <button
              onClick={() => navigate('prev')}
              aria-label="Previous figurine"
              className="w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center border-2 border-white bg-transparent text-white hover:scale-[1.08] hover:bg-white/12 cursor-pointer transition-[transform,background-color] duration-150"
            >
              <ArrowLeft size={26} strokeWidth={2.25} />
            </button>
            <button
              onClick={() => navigate('next')}
              aria-label="Next figurine"
              className="w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center border-2 border-white bg-transparent text-white hover:scale-[1.08] hover:bg-white/12 cursor-pointer transition-[transform,background-color] duration-150"
            >
              <ArrowRight size={26} strokeWidth={2.25} />
            </button>
          </div>
        </div>

        <a 
          href="#"
          className="absolute bottom-6 right-4 sm:bottom-20 sm:right-10 flex items-center text-white z-60 font-anton text-[clamp(20px,4vw,56px)] font-normal opacity-95 hover:opacity-100 tracking-[-0.02em] leading-none uppercase no-underline transition-opacity duration-200"
        >
          DISCOVER IT
          <ArrowRight className="w-5 h-5 sm:w-8 sm:h-8 ml-2" strokeWidth={2.25} />
        </a>
      </div>
    </div>
  );
}
