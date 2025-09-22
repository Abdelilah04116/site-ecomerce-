import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEOHead = ({ 
  title = "IPTV Premium - Regardez vos chaînes préférées en illimité",
  description = "Découvrez IPTV Premium, votre service d'abonnement IPTV avec plus de 5000 chaînes en haute définition. Qualité premium, support 24/7, installation gratuite.",
  keywords = "IPTV, abonnement IPTV, chaînes TV, télévision internet, streaming, HD, France",
  image = "/assets/images/og-image.jpg",
  url = "https://iptvpremium.com"
}) => {
  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="IPTV Premium" />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="fr" />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="IPTV Premium" />
      <meta property="og:locale" content="fr_FR" />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />
      
      {/* Additional SEO */}
      <meta name="theme-color" content="#1976D2" />
      <meta name="msapplication-TileColor" content="#1976D2" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      
      {/* Canonical URL */}
      <link rel="canonical" href={url} />
      
      {/* Favicon */}
      <link rel="icon" type="image/x-icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "IPTV Premium",
          "url": "https://iptvpremium.com",
          "logo": "https://iptvpremium.com/assets/images/logo.png",
          "description": "Service d'abonnement IPTV premium avec plus de 5000 chaînes en haute définition",
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+33-1-23-45-67-89",
            "contactType": "customer service",
            "availableLanguage": "French"
          },
          "sameAs": [
            "https://www.facebook.com/iptvpremium",
            "https://www.twitter.com/iptvpremium",
            "https://www.instagram.com/iptvpremium"
          ]
        })}
      </script>
    </Helmet>
  );
};

export default SEOHead;
