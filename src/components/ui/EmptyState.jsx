import React from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';

/** Reusable empty state display for Cart, Wishlist, or Search filters */
export default function EmptyState({ 
  icon = '🌿', 
  title = 'No Items Found', 
  description = 'Add some items to get started.', 
  actionText = 'Browse Plants', 
  actionLink = '/shop',
  onClick = null
}) {
  return (
    <div className="text-center py-20 px-6 max-w-lg mx-auto bg-surfaceGlass/20 rounded-[2.5rem] border border-border/80 backdrop-blur shadow-soft flex flex-col items-center justify-center">
      {/* Decorative Icon */}
      <span className="text-7xl block mb-6 filter drop-shadow-md select-none animate-bounce duration-1000">
        {icon}
      </span>
      
      {/* Headings */}
      <h3 className="text-2xl font-heading font-extrabold text-text mb-3 tracking-tight">
        {title}
      </h3>
      
      {/* Description */}
      <p className="text-text-muted mb-8 text-sm leading-relaxed max-w-sm">
        {description}
      </p>
      
      {/* CTA Button */}
      {actionText && (
        onClick ? (
          <Button onClick={onClick} className="rounded-full shadow-elegant px-8 py-3.5 bg-primary hover:bg-primary-hover font-bold text-xs">
            {actionText}
          </Button>
        ) : actionLink ? (
          <Link to={actionLink}>
            <Button className="rounded-full shadow-elegant px-8 py-3.5 bg-primary hover:bg-primary-hover font-bold text-xs">
              {actionText}
            </Button>
          </Link>
        ) : null
      )}
    </div>
  );
}
