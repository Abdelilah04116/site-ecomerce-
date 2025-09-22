import React from 'react';
import Hero from '../components/Hero';
import TestimonialCard from '../components/TestimonialCard';
import SEOHead from '../components/SEOHead';
import { Link } from 'react-router-dom';

const Home = () => {
  const testimonials = [
    {
      name: "Marie Dubois",
      role: "Client depuis 2 ans",
      content: "Service exceptionnel ! Plus de 5000 chaînes en HD, jamais de coupure. L'équipe support est réactive et professionnelle.",
      avatar: "/assets/images/testimonial1.jpg"
    },
    {
      name: "Jean Martin",
      role: "Client depuis 1 an",
      content: "Parfait pour regarder le sport en direct. Qualité d'image impeccable et prix très compétitif. Je recommande vivement !",
      avatar: "/assets/images/testimonial2.jpg"
    },
    {
      name: "Sophie Laurent",
      role: "Client depuis 6 mois",
      content: "Installation facile, interface intuitive. Mes enfants adorent les chaînes jeunesse et moi les films récents. Excellent rapport qualité-prix.",
      avatar: "/assets/images/testimonial3.jpg"
    }
  ];

  const features = [
    {
      icon: "📺",
      title: "5000+ Chaînes",
      description: "Plus de 5000 chaînes du monde entier en haute définition"
    },
    {
      icon: "⚡",
      title: "Instantané",
      description: "Changement de chaîne instantané sans délai de chargement"
    },
    {
      icon: "📱",
      title: "Multi-appareils",
      description: "Regardez sur TV, smartphone, tablette et ordinateur"
    },
    {
      icon: "🔒",
      title: "Sécurisé",
      description: "Connexion sécurisée et données protégées"
    }
  ];

  return (
    <div className="min-h-screen">
      <SEOHead 
        title="IPTV Premium - Regardez vos chaînes préférées en illimité"
        description="Découvrez IPTV Premium, votre service d'abonnement IPTV avec plus de 5000 chaînes en haute définition. Qualité premium, support 24/7, installation gratuite."
        keywords="IPTV, abonnement IPTV, chaînes TV, télévision internet, streaming, HD, France"
      />
      {/* Hero Section */}
      <Hero 
        backgroundImage="/assets/images/hero-bg.jpg"
        backgroundVideo="/assets/videos/hero-bg.mp4"
        showVideo={true}
      />

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-dark mb-4">
              Pourquoi choisir IPTV Premium ?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Découvrez les avantages qui font de nous le leader du marché IPTV en France
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-primary-dark mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section-padding bg-background-light">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-primary-dark mb-6">
                Une expérience de divertissement exceptionnelle
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Depuis 2020, IPTV Premium révolutionne la façon dont vous regardez la télévision. 
                Notre technologie de pointe vous garantit une qualité d'image cristalline et une 
                stabilité de connexion incomparable.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Que vous soyez passionné de sport, de cinéma, de séries ou d'actualités, 
                notre plateforme vous offre un accès illimité à un contenu premium du monde entier.
              </p>
              <Link
                to="/about"
                className="btn-primary"
              >
                Découvrir notre histoire
              </Link>
            </div>
            <div className="relative">
              <img 
                src="/assets/images/about-section.jpg" 
                alt="Équipe IPTV Premium"
                className="w-full h-96 object-cover rounded-xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-secondary-orange text-white p-6 rounded-xl shadow-lg">
                <div className="text-3xl font-bold">5000+</div>
                <div className="text-sm">Clients satisfaits</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-dark mb-4">
              Ce que disent nos clients
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Plus de 5000 clients nous font confiance pour leur divertissement quotidien
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        className="section-padding relative overflow-hidden"
        style={{
          backgroundImage: "url('/assets/images/cta-bg.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-primary-dark/80"></div>
        <div className="relative z-10 text-center text-white">
          <div className="container-custom">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Prêt à commencer votre aventure IPTV ?
            </h2>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Rejoignez des milliers de clients satisfaits et profitez dès aujourd'hui 
              de plus de 5000 chaînes en haute définition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/pricing"
                className="btn-primary text-lg px-8 py-4"
              >
                Voir les tarifs
              </Link>
              <Link
                to="/contact"
                className="btn-secondary text-lg px-8 py-4"
              >
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
