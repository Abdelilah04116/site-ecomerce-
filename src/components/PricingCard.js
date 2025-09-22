import React from 'react';
import { Link } from 'react-router-dom';

const PricingCard = ({ 
  title, 
  price, 
  period, 
  features, 
  isPopular = false, 
  image = '/assets/images/pricing-default.jpg',
  ctaText = "Acheter maintenant",
  ctaLink = "/contact"
}) => {
  return (
    <div className={`card p-8 relative ${isPopular ? 'ring-2 ring-secondary-orange transform scale-105' : ''}`}>
      {isPopular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-secondary-orange text-white px-4 py-1 rounded-full text-sm font-semibold">
            Le plus populaire
          </span>
        </div>
      )}
      
      {/* Image */}
      <div className="mb-6">
        <img 
          src={image} 
          alt={`Pack ${title}`}
          className="w-full h-48 object-cover rounded-lg"
        />
      </div>
      
      {/* Title and Price */}
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-primary-dark mb-2">{title}</h3>
        <div className="flex items-baseline justify-center">
          <span className="text-4xl font-bold text-secondary-orange">${price}</span>
          <span className="text-gray-600 ml-2">/{period}</span>
        </div>
      </div>
      
      {/* Features */}
      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center">
            <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span className="text-gray-600">{feature}</span>
          </li>
        ))}
      </ul>
      
      {/* CTA Button */}
      <Link
        to={ctaLink}
        className={`w-full text-center py-3 px-6 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
          isPopular 
            ? 'bg-secondary-orange hover:bg-orange-600 text-white' 
            : 'bg-primary-blue hover:bg-blue-700 text-white'
        }`}
      >
        {ctaText}
      </Link>
    </div>
  );
};

export default PricingCard;
