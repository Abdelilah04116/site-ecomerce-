import React from 'react';
import { Link } from 'react-router-dom';

const BlogCard = ({ 
  title, 
  excerpt, 
  image = '/assets/images/blog-default.jpg',
  author = 'Équipe IPTV',
  date = new Date().toLocaleDateString('fr-FR'),
  slug = '#',
  readTime = '5 min'
}) => {
  return (
    <article className="card overflow-hidden group">
      {/* Image */}
      <div className="relative overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-secondary-orange text-white px-3 py-1 rounded-full text-sm font-semibold">
            IPTV
          </span>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6">
        <div className="flex items-center text-sm text-gray-500 mb-3">
          <span>{author}</span>
          <span className="mx-2">•</span>
          <span>{date}</span>
          <span className="mx-2">•</span>
          <span>{readTime} de lecture</span>
        </div>
        
        <h3 className="text-xl font-bold text-primary-dark mb-3 group-hover:text-secondary-orange transition-colors duration-300">
          {title}
        </h3>
        
        <p className="text-gray-600 mb-4 leading-relaxed">
          {excerpt}
        </p>
        
        <Link
          to={`/blog/${slug}`}
          className="inline-flex items-center text-secondary-orange hover:text-orange-600 font-semibold transition-colors duration-300"
        >
          Lire la suite
          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </article>
  );
};

export default BlogCard;
