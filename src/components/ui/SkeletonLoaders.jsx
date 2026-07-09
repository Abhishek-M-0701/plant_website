import React from 'react';

/** Reusable animated shimmer skeleton components for premium loading states */
export function CardSkeleton() {
  return (
    <div className="w-full flex flex-col bg-surfaceGlass/30 rounded-[2rem] border border-border overflow-hidden relative shadow-soft">
      {/* Image Skeleton */}
      <div className="aspect-[4/5] bg-gray-200/50 dark:bg-gray-800/50 relative overflow-hidden animate-pulse">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]" />
      </div>
      
      {/* Content Skeleton */}
      <div className="p-5 space-y-4 flex-1">
        <div className="flex justify-between items-center">
          <div className="h-4 bg-gray-200/50 dark:bg-gray-800/50 rounded-md w-1/3 animate-pulse" />
          <div className="h-4 bg-gray-200/50 dark:bg-gray-800/50 rounded-md w-1/4 animate-pulse" />
        </div>
        
        <div className="h-6 bg-gray-200/50 dark:bg-gray-800/50 rounded-md w-3/4 animate-pulse" />
        <div className="h-4 bg-gray-200/50 dark:bg-gray-800/50 rounded-md w-1/2 animate-pulse" />
        
        <div className="flex gap-4 items-center">
          <div className="h-4 bg-gray-200/50 dark:bg-gray-800/50 rounded-md w-1/4 animate-pulse" />
          <div className="h-4 bg-gray-200/50 dark:bg-gray-800/50 rounded-md w-1/4 animate-pulse" />
        </div>
        
        <div className="h-10 bg-gray-200/50 dark:bg-gray-800/50 rounded-full w-full animate-pulse mt-auto" />
      </div>
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start py-8">
      {/* Left Image Gallery Skeleton */}
      <div className="lg:col-span-6 space-y-4">
        <div className="aspect-square bg-gray-200/50 dark:bg-gray-800/50 rounded-[2.5rem] animate-pulse" />
        <div className="grid grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="aspect-square bg-gray-200/50 dark:bg-gray-800/50 rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>
      
      {/* Right Content Skeleton */}
      <div className="lg:col-span-6 space-y-6">
        <div className="h-4 bg-gray-200/50 dark:bg-gray-800/50 rounded-md w-1/4 animate-pulse" />
        <div className="h-12 bg-gray-200/50 dark:bg-gray-800/50 rounded-md w-3/4 animate-pulse" />
        <div className="h-6 bg-gray-200/50 dark:bg-gray-800/50 rounded-md w-1/2 animate-pulse" />
        <div className="h-24 bg-gray-200/50 dark:bg-gray-800/50 rounded-2xl w-full animate-pulse" />
        
        <div className="grid grid-cols-2 gap-4">
          <div className="h-12 bg-gray-200/50 dark:bg-gray-800/50 rounded-xl animate-pulse" />
          <div className="h-12 bg-gray-200/50 dark:bg-gray-800/50 rounded-xl animate-pulse" />
        </div>
        
        <div className="h-14 bg-gray-200/50 dark:bg-gray-800/50 rounded-full w-full animate-pulse" />
      </div>
    </div>
  );
}

export function CartItemSkeleton() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 p-4 bg-surface border border-border rounded-3xl items-start sm:items-center animate-pulse">
      <div className="w-24 h-24 rounded-2xl bg-gray-200/50 dark:bg-gray-800/50 shrink-0" />
      <div className="flex-1 space-y-3 min-w-0">
        <div className="h-6 bg-gray-200/50 dark:bg-gray-800/50 rounded-md w-2/3" />
        <div className="h-4 bg-gray-200/50 dark:bg-gray-800/50 rounded-md w-1/3" />
      </div>
      <div className="w-28 h-8 rounded-full bg-gray-200/50 dark:bg-gray-800/50 sm:mx-4" />
      <div className="w-20 h-6 bg-gray-200/50 dark:bg-gray-800/50 rounded-md" />
    </div>
  );
}
