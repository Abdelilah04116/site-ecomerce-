import React from 'react';
import BlogCard from '../components/BlogCard';
import SEOHead from '../components/SEOHead';
import { Link } from 'react-router-dom';

const Blog = () => {
  const blogPosts = [
    {
      title: "Pourquoi choisir l'IPTV en 2025 ?",
      excerpt: "Découvrez les avantages de l'IPTV par rapport à la télévision traditionnelle et pourquoi de plus en plus de foyers font ce choix révolutionnaire.",
      image: "/assets/images/blog-iptv-2025.jpg",
      author: "Équipe IPTV",
      date: "15 Janvier 2025",
      slug: "pourquoi-choisir-iptv-2025",
      readTime: "5 min"
    },
    {
      title: "Comment installer facilement votre abonnement IPTV ?",
      excerpt: "Guide complet étape par étape pour installer et configurer votre service IPTV sur tous vos appareils en quelques minutes seulement.",
      image: "/assets/images/blog-installation.jpg",
      author: "Support Technique",
      date: "12 Janvier 2025",
      slug: "installation-abonnement-iptv",
      readTime: "8 min"
    },
    {
      title: "Les meilleures chaînes sportives disponibles en IPTV",
      excerpt: "Explorez notre sélection des meilleures chaînes sportives internationales disponibles sur notre plateforme IPTV Premium.",
      image: "/assets/images/blog-sport-channels.jpg",
      author: "Équipe Contenu",
      date: "10 Janvier 2025",
      slug: "meilleures-chaines-sportives-iptv",
      readTime: "6 min"
    },
    {
      title: "IPTV vs Télévision par satellite : Comparatif complet",
      excerpt: "Analyse détaillée des différences entre l'IPTV et la télévision par satellite pour vous aider à faire le meilleur choix.",
      image: "/assets/images/blog-iptv-vs-satellite.jpg",
      author: "Équipe Technique",
      date: "8 Janvier 2025",
      slug: "iptv-vs-television-satellite",
      readTime: "7 min"
    },
    {
      title: "Optimiser votre connexion internet pour l'IPTV",
      excerpt: "Conseils pratiques pour optimiser votre connexion internet et profiter d'une expérience IPTV fluide et de qualité.",
      image: "/assets/images/blog-optimisation-internet.jpg",
      author: "Support Technique",
      date: "5 Janvier 2025",
      slug: "optimiser-connexion-internet-iptv",
      readTime: "4 min"
    },
    {
      title: "Les nouveautés IPTV de janvier 2025",
      excerpt: "Découvrez les dernières chaînes ajoutées, les nouvelles fonctionnalités et les améliorations de notre service IPTV.",
      image: "/assets/images/blog-nouveautes-janvier.jpg",
      author: "Équipe Développement",
      date: "3 Janvier 2025",
      slug: "nouveautes-iptv-janvier-2025",
      readTime: "3 min"
    }
  ];

  const categories = [
    { name: "Tous", count: 12, active: true },
    { name: "Installation", count: 3, active: false },
    { name: "Conseils", count: 4, active: false },
    { name: "Nouveautés", count: 2, active: false },
    { name: "Technique", count: 3, active: false }
  ];

  return (
    <div className="min-h-screen pt-16">
      <SEOHead 
        title="Blog IPTV Premium - Conseils, guides et actualités IPTV"
        description="Découvrez notre blog IPTV Premium avec des guides d'installation, conseils techniques, nouveautés et actualités sur le monde de l'IPTV."
        keywords="blog IPTV, conseils IPTV, guide installation IPTV, actualités IPTV, tutoriels IPTV"
      />
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-r from-primary-blue to-primary-dark text-white">
        <div className="container-custom text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Blog IPTV Premium
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-8">
            Découvrez nos conseils, guides et actualités pour optimiser votre expérience IPTV
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <span className="bg-white/20 px-4 py-2 rounded-full">📺 Guides d'installation</span>
            <span className="bg-white/20 px-4 py-2 rounded-full">⚡ Conseils techniques</span>
            <span className="bg-white/20 px-4 py-2 rounded-full">🆕 Dernières nouveautés</span>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-white border-b">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  category.active
                    ? 'bg-secondary-orange text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="section-padding bg-background-light">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <BlogCard key={index} {...post} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="section-padding bg-primary-dark text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Restez informé des dernières actualités
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Abonnez-vous à notre newsletter pour recevoir nos derniers articles, 
            conseils et offres exclusives directement dans votre boîte mail.
          </p>
          
          <div className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-secondary-orange"
              />
              <button className="btn-primary whitespace-nowrap">
                S'abonner
              </button>
            </div>
            <p className="text-sm text-gray-300 mt-4">
              Nous respectons votre vie privée. Désabonnement possible à tout moment.
            </p>
          </div>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-dark mb-4">
              Sujets populaires
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Les articles les plus lus par notre communauté
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              to="/blog/installation"
              className="card p-6 text-center group hover:shadow-xl transition-all duration-300"
            >
              <div className="text-4xl mb-4">🛠️</div>
              <h3 className="text-lg font-semibold text-primary-dark mb-2 group-hover:text-secondary-orange transition-colors duration-300">
                Installation
              </h3>
              <p className="text-gray-600 text-sm">
                Guides d'installation et configuration
              </p>
            </Link>
            
            <Link
              to="/blog/optimisation"
              className="card p-6 text-center group hover:shadow-xl transition-all duration-300"
            >
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-lg font-semibold text-primary-dark mb-2 group-hover:text-secondary-orange transition-colors duration-300">
                Optimisation
              </h3>
              <p className="text-gray-600 text-sm">
                Conseils pour optimiser votre expérience
              </p>
            </Link>
            
            <Link
              to="/blog/sport"
              className="card p-6 text-center group hover:shadow-xl transition-all duration-300"
            >
              <div className="text-4xl mb-4">⚽</div>
              <h3 className="text-lg font-semibold text-primary-dark mb-2 group-hover:text-secondary-orange transition-colors duration-300">
                Sport
              </h3>
              <p className="text-gray-600 text-sm">
                Chaînes sportives et événements
              </p>
            </Link>
            
            <Link
              to="/blog/technique"
              className="card p-6 text-center group hover:shadow-xl transition-all duration-300"
            >
              <div className="text-4xl mb-4">🔧</div>
              <h3 className="text-lg font-semibold text-primary-dark mb-2 group-hover:text-secondary-orange transition-colors duration-300">
                Technique
              </h3>
              <p className="text-gray-600 text-sm">
                Solutions techniques et dépannage
              </p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
