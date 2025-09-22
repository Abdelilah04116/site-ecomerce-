import React, { useState } from 'react';
import SEOHead from '../components/SEOHead';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ici vous pouvez ajouter la logique d'envoi du formulaire
    console.log('Form submitted:', formData);
    alert('Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: "📧",
      title: "Email",
      details: "support@iptvpremium.com",
      description: "Réponse sous 24h"
    },
    {
      icon: "📱",
      title: "WhatsApp",
      details: "+33 1 23 45 67 89",
      description: "Support instantané"
    },
    {
      icon: "🕒",
      title: "Support 24/7",
      details: "Disponible 24h/24",
      description: "Assistance technique"
    },
    {
      icon: "📍",
      title: "Adresse",
      details: "123 Rue de la Technologie",
      description: "75001 Paris, France"
    }
  ];

  const faqs = [
    {
      question: "Comment puis-je contacter le support technique ?",
      answer: "Vous pouvez nous contacter par email, WhatsApp ou via notre chat en ligne. Notre équipe est disponible 24h/24 pour vous aider."
    },
    {
      question: "Quel est le délai de réponse moyen ?",
      answer: "Nous nous efforçons de répondre à tous les messages dans les 24 heures. Pour les urgences, utilisez WhatsApp pour une réponse immédiate."
    },
    {
      question: "Puis-je programmer un appel de support ?",
      answer: "Oui, vous pouvez demander un rappel en précisant vos disponibilités dans votre message. Nous vous contacterons aux heures qui vous conviennent."
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      <SEOHead 
        title="Contact IPTV Premium - Support technique et assistance"
        description="Contactez IPTV Premium pour toute question ou assistance. Support technique 24/7, email, WhatsApp. Installation gratuite et accompagnement personnalisé."
        keywords="contact IPTV, support IPTV, assistance IPTV, service client IPTV, WhatsApp IPTV"
      />
      {/* Hero Section */}
      <section 
        className="section-padding relative overflow-hidden"
        style={{
          backgroundImage: "url('/assets/images/contact-bg.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-primary-dark/80"></div>
        <div className="relative z-10 text-center text-white">
          <div className="container-custom">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Contactez-nous
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-8">
              Notre équipe est là pour vous accompagner. N'hésitez pas à nous contacter 
              pour toute question ou demande d'assistance.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-white/20 px-4 py-2 rounded-full">📧 Email</span>
              <span className="bg-white/20 px-4 py-2 rounded-full">📱 WhatsApp</span>
              <span className="bg-white/20 px-4 py-2 rounded-full">🕒 24/7</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="section-padding bg-background-light">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-primary-dark mb-8">
                Informations de contact
              </h2>
              
              <div className="space-y-6 mb-8">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="text-3xl">{info.icon}</div>
                    <div>
                      <h3 className="text-lg font-semibold text-primary-dark mb-1">
                        {info.title}
                      </h3>
                      <p className="text-secondary-orange font-medium mb-1">
                        {info.details}
                      </p>
                      <p className="text-gray-600 text-sm">
                        {info.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map Placeholder */}
              <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <div className="text-4xl mb-2">🗺️</div>
                  <p>Carte interactive</p>
                  <p className="text-sm">123 Rue de la Technologie, 75001 Paris</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="card p-8">
                <h2 className="text-2xl font-bold text-primary-dark mb-6">
                  Envoyez-nous un message
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-orange focus:border-transparent transition-all duration-300"
                        placeholder="Votre nom"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-orange focus:border-transparent transition-all duration-300"
                        placeholder="votre@email.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                      Sujet *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-orange focus:border-transparent transition-all duration-300"
                    >
                      <option value="">Sélectionnez un sujet</option>
                      <option value="support">Support technique</option>
                      <option value="billing">Facturation</option>
                      <option value="new-account">Nouveau compte</option>
                      <option value="complaint">Réclamation</option>
                      <option value="other">Autre</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-orange focus:border-transparent transition-all duration-300 resize-none"
                      placeholder="Décrivez votre demande en détail..."
                    />
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full btn-primary text-lg py-4"
                  >
                    Envoyer le message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-dark mb-4">
              Questions fréquentes
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Trouvez rapidement les réponses aux questions les plus courantes
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="card p-6">
                  <h3 className="text-xl font-semibold text-primary-dark mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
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
            Découvrez nos abonnements IPTV et rejoignez des milliers de clients satisfaits.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/pricing"
              className="btn-primary text-lg px-8 py-4"
            >
              Voir les tarifs
            </a>
            <a
              href="https://wa.me/33123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-lg px-8 py-4"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
