import React from 'react';
import { Link } from 'react-router-dom';

const Hero = ({ 
  backgroundImage = '/assets/images/hero-bg.jpg',
  backgroundVideo = '/assets/videos/hero-bg.mp4',
  title = "Regardez vos chaînes préférées en illimité avec notre IPTV",
  subtitle = "Découvrez plus de 5000 chaînes en haute définition, films, séries et événements sportifs en direct. Qualité premium garantie.",
  showVideo = false 
}) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image/Video */}
      <div className="absolute inset-0 z-0">
        {showVideo && backgroundVideo ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source src={backgroundVideo} type="video/mp4" />
            <img 
              src={backgroundImage} 
              alt="Background IPTV" 
              className="w-full h-full object-cover"
            />
          </video>
        ) : (
          <img 
            src={backgroundImage} 
            alt="Background IPTV" 
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          {title}
        </h1>
        <p className="text-lg sm:text-xl lg:text-2xl mb-8 text-gray-200 leading-relaxed">
          {subtitle}
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            to="/pricing"
            className="btn-primary text-lg px-8 py-4 inline-block"
          >
            Commencer maintenant
          </Link>
          <Link
            to="/about"
            className="btn-secondary text-lg px-8 py-4 inline-block"
          >
            En savoir plus
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-secondary-orange mb-2">5000+</div>
            <div className="text-gray-300">Clients satisfaits</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-secondary-orange mb-2">5000+</div>
            <div className="text-gray-300">Chaînes disponibles</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-secondary-orange mb-2">24/7</div>
            <div className="text-gray-300">Support technique</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
