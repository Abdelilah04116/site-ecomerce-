import React from 'react';
import SEOHead from '../components/SEOHead';
import { Link } from 'react-router-dom';

const About = () => {
  const team = [
    {
      name: "Marie Dubois",
      role: "Directrice Technique",
      image: "/assets/images/team-marie.jpg",
      description: "15 ans d'expérience dans les technologies IPTV"
    },
    {
      name: "Jean Martin",
      role: "Responsable Support",
      image: "/assets/images/team-jean.jpg",
      description: "Expert en support client et résolution de problèmes"
    },
    {
      name: "Sophie Laurent",
      role: "Chef de Projet",
      image: "/assets/images/team-sophie.jpg",
      description: "Spécialiste en gestion de projets technologiques"
    }
  ];

  const values = [
    {
      icon: "🎯",
      title: "Excellence",
      description: "Nous nous efforçons de fournir le meilleur service IPTV possible"
    },
    {
      icon: "🤝",
      title: "Confiance",
      description: "La transparence et l'honnêteté guident toutes nos actions"
    },
    {
      icon: "⚡",
      title: "Innovation",
      description: "Nous adoptons les dernières technologies pour améliorer votre expérience"
    },
    {
      icon: "💡",
      title: "Support",
      description: "Notre équipe est là pour vous accompagner à chaque étape"
    }
  ];

  const stats = [
    { number: "5000+", label: "Clients satisfaits" },
    { number: "5000+", label: "Chaînes disponibles" },
    { number: "99.9%", label: "Disponibilité" },
    { number: "24/7", label: "Support technique" }
  ];

  return (
    <div className="min-h-screen pt-16">
      <SEOHead 
        title="À propos d'IPTV Premium - Votre partenaire IPTV de confiance"
        description="Découvrez l'histoire d'IPTV Premium, notre équipe et nos valeurs. Plus de 5000 clients satisfaits depuis 2020. Service IPTV premium avec support 24/7."
        keywords="à propos IPTV, équipe IPTV, histoire IPTV, valeurs IPTV, IPTV Premium"
      />
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-r from-primary-blue to-primary-dark text-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold mb-6">
                À propos d'IPTV Premium
              </h1>
              <p className="text-xl text-gray-200 mb-8 leading-relaxed">
                Depuis 2020, IPTV Premium révolutionne la façon dont vous regardez la télévision. 
                Notre mission est de vous offrir un divertissement illimité, accessible partout et à tout moment.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/pricing"
                  className="btn-primary text-lg px-8 py-4"
                >
                  Découvrir nos offres
                </Link>
                <Link
                  to="/contact"
                  className="btn-secondary text-lg px-8 py-4"
                >
                  Nous contacter
                </Link>
              </div>
            </div>
            <div className="relative">
              <img 
                src="/assets/images/about-hero.jpg" 
                alt="Équipe IPTV Premium"
                className="w-full h-96 object-cover rounded-xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-secondary-orange text-white p-6 rounded-xl shadow-lg">
                <div className="text-2xl font-bold">2020</div>
                <div className="text-sm">Année de création</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-dark mb-8">
              Notre histoire
            </h2>
            <div className="prose prose-lg mx-auto text-gray-600 leading-relaxed">
              <p className="mb-6">
                IPTV Premium est né d'une vision simple : démocratiser l'accès à un contenu télévisuel 
                de qualité supérieure. Fondée en 2020 par une équipe de passionnés de technologie, 
                notre entreprise s'est rapidement imposée comme un leader du marché IPTV en France.
              </p>
              <p className="mb-6">
                Notre parcours a commencé avec la conviction que la télévision traditionnelle ne 
                répondait plus aux besoins modernes des consommateurs. Nous avons donc développé 
                une plateforme innovante qui combine la richesse du contenu traditionnel avec la 
                flexibilité des nouvelles technologies.
              </p>
              <p>
                Aujourd'hui, nous sommes fiers de servir plus de 5000 clients satisfaits et de 
                proposer plus de 5000 chaînes en haute définition. Notre engagement envers 
                l'excellence et l'innovation nous pousse constamment à améliorer nos services 
                et à anticiper les besoins de nos utilisateurs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-background-light">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-dark mb-4">
              Nos chiffres parlent d'eux-mêmes
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Des résultats qui témoignent de notre engagement envers l'excellence
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl sm:text-5xl font-bold text-secondary-orange mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-dark mb-4">
              Nos valeurs
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Les principes qui guident notre action au quotidien
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center group">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-primary-dark mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-background-light">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-dark mb-4">
              Notre équipe
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Des professionnels passionnés qui travaillent pour votre satisfaction
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="card p-6 text-center group">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-24 h-24 rounded-full object-cover mx-auto mb-4 group-hover:scale-105 transition-transform duration-300"
                />
                <h3 className="text-xl font-semibold text-primary-dark mb-2">
                  {member.name}
                </h3>
                <p className="text-secondary-orange font-medium mb-2">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-primary-dark mb-6">
                Notre mission
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Chez IPTV Premium, nous croyons que le divertissement de qualité doit être 
                accessible à tous. Notre mission est de révolutionner l'expérience télévisuelle 
                en proposant un service fiable, innovant et abordable.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Nous nous engageons à fournir un contenu diversifié et de haute qualité, 
                tout en maintenant un service client exceptionnel et une technologie de pointe.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-600">Service client 24/7</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-600">Technologie de pointe</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-600">Contenu premium</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="/assets/images/mission-image.jpg" 
                alt="Mission IPTV Premium"
                className="w-full h-96 object-cover rounded-xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-primary-blue/20 rounded-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-dark text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Rejoignez l'aventure IPTV Premium
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Découvrez pourquoi plus de 5000 clients nous font confiance pour leur divertissement quotidien.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/pricing"
              className="btn-primary text-lg px-8 py-4"
            >
              Voir nos tarifs
            </Link>
            <Link
              to="/contact"
              className="btn-secondary text-lg px-8 py-4"
            >
              Nous contacter
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
