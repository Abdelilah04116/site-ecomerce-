import React from 'react';
import PricingCard from '../components/PricingCard';
import SEOHead from '../components/SEOHead';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const pricingPlans = [
    {
      title: "Pack 1 Mois",
      price: 10,
      period: "mois",
      image: "/assets/images/pack-1month.jpg",
      features: [
        "5000+ chaînes HD",
        "Accès multi-appareils",
        "Support technique 24/7",
        "Mise à jour gratuite",
        "Qualité Full HD",
        "Chaînes sportives incluses"
      ],
      ctaText: "Acheter maintenant",
      ctaLink: "/contact"
    },
    {
      title: "Pack 6 Mois",
      price: 50,
      period: "6 mois",
      image: "/assets/images/pack-6months.jpg",
      features: [
        "5000+ chaînes HD",
        "Accès multi-appareils",
        "Support technique 24/7",
        "Mise à jour gratuite",
        "Qualité Full HD",
        "Chaînes sportives incluses",
        "Économie de 10€",
        "Priorité support"
      ],
      isPopular: true,
      ctaText: "Acheter maintenant",
      ctaLink: "/contact"
    },
    {
      title: "Pack 12 Mois",
      price: 90,
      period: "12 mois",
      image: "/assets/images/pack-12months.jpg",
      features: [
        "5000+ chaînes HD",
        "Accès multi-appareils",
        "Support technique 24/7",
        "Mise à jour gratuite",
        "Qualité Full HD",
        "Chaînes sportives incluses",
        "Économie de 30€",
        "Support prioritaire",
        "Fonctionnalités premium"
      ],
      ctaText: "Acheter maintenant",
      ctaLink: "/contact"
    }
  ];

  const features = [
    {
      icon: "📺",
      title: "5000+ Chaînes",
      description: "Plus de 5000 chaînes internationales en haute définition"
    },
    {
      icon: "⚡",
      title: "Instantané",
      description: "Changement de chaîne sans délai, qualité optimale"
    },
    {
      icon: "📱",
      title: "Multi-appareils",
      description: "Regardez sur tous vos appareils simultanément"
    },
    {
      icon: "🔒",
      title: "Sécurisé",
      description: "Connexion chiffrée et données protégées"
    },
    {
      icon: "🎯",
      title: "Sport en direct",
      description: "Tous les événements sportifs en temps réel"
    },
    {
      icon: "🎬",
      title: "Films & Séries",
      description: "Derniers films et séries en exclusivité"
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      <SEOHead 
        title="Tarifs IPTV Premium - Abonnements IPTV à partir de 10€/mois"
        description="Découvrez nos tarifs IPTV Premium : Pack 1 mois (10€), Pack 6 mois (50€), Pack 12 mois (90€). Plus de 5000 chaînes HD, support 24/7, installation gratuite."
        keywords="tarifs IPTV, prix IPTV, abonnement IPTV pas cher, IPTV France, prix chaînes TV"
      />
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-r from-primary-blue to-primary-dark text-white">
        <div className="container-custom text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Tarifs IPTV Premium
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-8">
            Choisissez l'abonnement qui correspond à vos besoins. 
            Tous nos packs incluent plus de 5000 chaînes en haute définition.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <span className="bg-white/20 px-4 py-2 rounded-full">✓ Sans engagement</span>
            <span className="bg-white/20 px-4 py-2 rounded-full">✓ Support 24/7</span>
            <span className="bg-white/20 px-4 py-2 rounded-full">✓ Installation gratuite</span>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-padding bg-background-light">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <PricingCard key={index} {...plan} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-dark mb-4">
              Inclus dans tous nos abonnements
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Profitez de fonctionnalités premium avec chaque abonnement IPTV Premium
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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

      {/* FAQ Section */}
      <section className="section-padding bg-background-light">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-dark mb-4">
              Questions fréquentes
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Trouvez les réponses aux questions les plus courantes sur nos abonnements
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              <div className="card p-6">
                <h3 className="text-xl font-semibold text-primary-dark mb-3">
                  Comment puis-je annuler mon abonnement ?
                </h3>
                <p className="text-gray-600">
                  Vous pouvez annuler votre abonnement à tout moment depuis votre espace client. 
                  Aucun frais de résiliation n'est appliqué.
                </p>
              </div>
              
              <div className="card p-6">
                <h3 className="text-xl font-semibold text-primary-dark mb-3">
                  Puis-je regarder sur plusieurs appareils ?
                </h3>
                <p className="text-gray-600">
                  Oui, tous nos abonnements incluent l'accès multi-appareils. 
                  Vous pouvez regarder sur votre TV, smartphone, tablette et ordinateur simultanément.
                </p>
              </div>
              
              <div className="card p-6">
                <h3 className="text-xl font-semibold text-primary-dark mb-3">
                  Quelle est la qualité des chaînes ?
                </h3>
                <p className="text-gray-600">
                  Toutes nos chaînes sont disponibles en haute définition (HD) et Full HD. 
                  La qualité s'adapte automatiquement à votre connexion internet.
                </p>
              </div>
              
              <div className="card p-6">
                <h3 className="text-xl font-semibold text-primary-dark mb-3">
                  Y a-t-il des frais d'installation ?
                </h3>
                <p className="text-gray-600">
                  Non, l'installation et la configuration sont entièrement gratuites. 
                  Notre équipe technique vous accompagne jusqu'à la mise en service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-dark text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Prêt à commencer ?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Rejoignez des milliers de clients satisfaits et profitez dès aujourd'hui 
            de notre service IPTV premium.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="btn-primary text-lg px-8 py-4"
            >
              Choisir un abonnement
            </Link>
            <Link
              to="/about"
              className="btn-secondary text-lg px-8 py-4"
            >
              En savoir plus
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
