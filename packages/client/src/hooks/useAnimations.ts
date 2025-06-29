import { useEffect, useRef, useState, useCallback, MutableRefObject } from 'react';

interface UseAnimationOptions {
    threshold?: number;
    rootMargin?: string;
    triggerOnce?: boolean;
    delay?: number;
    staggerDelay?: number;
}

interface AnimationControls {
    ref: React.RefObject<any>;
    isVisible: boolean;
    animate: (animationClass: string, duration?: number) => void;
    reset: () => void;
}

export const useAnimation = (options: UseAnimationOptions = {}): AnimationControls => {
    const {
        threshold = 0.1,
        rootMargin = '0px 0px -10% 0px',
        triggerOnce = true,
        delay = 0,
        staggerDelay = 0
    } = options;

    const ref = useRef<HTMLElement>(null);
    const [isVisible, setIsVisible] = useState(false);
    const [hasAnimated, setHasAnimated] = useState(false);

    const animate = useCallback((animationClass: string, duration: number = 600) => {
        const element = ref.current;
        if (!element) return;

        element.classList.remove(animationClass);
        void element.offsetHeight; // Force reflow
        
        setTimeout(() => {
            element.classList.add(animationClass);
        }, delay + staggerDelay);

        setTimeout(() => {
            element.classList.remove(animationClass);
        }, delay + staggerDelay + duration);
    }, [delay, staggerDelay]);

    const reset = useCallback(() => {
        setIsVisible(false);
        setHasAnimated(false);
        const element = ref.current;
        if (element) {
            element.classList.remove('is-visible');
        }
    }, []);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && (!triggerOnce || !hasAnimated)) {
                    setTimeout(() => {
                        setIsVisible(true);
                        element.classList.add('is-visible');
                        setHasAnimated(true);
                    }, delay + staggerDelay);
                } else if (!triggerOnce && !entry.isIntersecting) {
                    setIsVisible(false);
                    element.classList.remove('is-visible');
                }
            },
            { threshold, rootMargin }
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, [threshold, rootMargin, triggerOnce, delay, staggerDelay, hasAnimated]);

    return { ref, isVisible, animate, reset };
};

export const useRippleEffect = <T extends HTMLElement = HTMLElement>() => {
    const ref = useRef<T>(null);

    const createRipple = useCallback((event: React.MouseEvent) => {
        const element = ref.current;
        if (!element) return;

        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        ripple.style.background = 'radial-gradient(circle, rgba(255, 255, 255, 0.6) 0%, transparent 70%)';
        ripple.style.borderRadius = '50%';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'rippleEffect 0.6s ease-out';
        ripple.style.pointerEvents = 'none';
        ripple.style.zIndex = '1000';

        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    }, []);

    return { ref, createRipple };
};

export const useMagneticHover = (strength: number = 10) => {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = element.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const deltaX = (e.clientX - centerX) * (strength / 100);
            const deltaY = (e.clientY - centerY) * (strength / 100);
            
            element.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
        };

        const handleMouseLeave = () => {
            element.style.transform = 'translate(0px, 0px)';
        };

        element.addEventListener('mousemove', handleMouseMove);
        element.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            element.removeEventListener('mousemove', handleMouseMove);
            element.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [strength]);

    return ref;
};

export const useParallax = (speed: number = 0.5) => {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const handleScroll = () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -speed;
            element.style.transform = `translateY(${rate}px)`;
        };

        let ticking = false;
        const requestTick = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', requestTick);
        return () => window.removeEventListener('scroll', requestTick);
    }, [speed]);

    return ref;
};

// Legacy hook for backward compatibility
export const useAnimateOnScroll = (
  threshold: number = 0.1,
  rootMargin: string = '0px'
): [MutableRefObject<null>, boolean] => {
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (element) {
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin }
    );

    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [threshold, rootMargin]);

  return [elementRef, isVisible];
};
