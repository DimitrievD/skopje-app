import React, { useState, useEffect } from 'react';
import '../NewHomepage.css'; // Assuming we can reuse or append styles here, or I will create a specific css file

interface Slide {
    id: number;
    image: string;
    title: string;
    subtitle: string;
    link: string;
}

const slides: Slide[] = [
    {
        id: 1,
        image: '/images/hero-main.jpg', // Placeholder, verify existence or use fallback
        title: 'Discover Skopje',
        subtitle: 'The City That Never Sleeps',
        link: '/explore'
    },
    {
        id: 2,
        image: '/images/culture.jpg',
        title: 'Experience Culture',
        subtitle: 'Museums, Theaters, and Galleries',
        link: '/culture'
    },
    {
        id: 3,
        image: '/images/nightlife.jpg', // Placeholder
        title: 'Vibrant Nightlife',
        subtitle: 'Best Bars and Clubs in Town',
        link: '/city-life'
    }
];

const HeroSlider: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000); // 5 seconds
        return () => clearInterval(timer);
    }, []);

    const goToSlide = (index: number) => {
        setCurrentSlide(index);
    };

    return (
        <section className="hero-slider relative h-[80vh] w-full overflow-hidden bg-gray-900 text-white">
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                        }`}
                    style={{
                        backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url(${slide.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                >
                    <div className="container mx-auto h-full flex items-center px-4">
                        <div className="max-w-2xl animate-fade-in-up">
                            <h1 className="text-5xl md:text-7xl font-bold mb-4">{slide.title}</h1>
                            <p className="text-xl md:text-2xl mb-8">{slide.subtitle}</p>
                            <a
                                href={slide.link}
                                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-colors inline-block"
                            >
                                Explore Now
                            </a>
                        </div>
                    </div>
                </div>
            ))}

            {/* Indicators */}
            <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center space-x-3">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`w-3 h-3 rounded-full transition-all ${index === currentSlide ? 'bg-white w-8' : 'bg-white/50 hover:bg-white/80'
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
};

export default HeroSlider;
