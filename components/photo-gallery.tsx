'use client';

import { useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';

interface PhotoGalleryProps {
  photos?: Array<{
    id: string;
    src: string;
    alt: string;
  }>;
}

export function PhotoGallery({ photos = [] }: PhotoGalleryProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  // Default placeholder if no photos provided
  const defaultPhotos = [
    {
      id: '1',
      src: '/placeholder-1.jpg',
      alt: 'Memory 1',
    },
    {
      id: '2',
      src: '/placeholder-2.jpg',
      alt: 'Memory 2',
    },
    {
      id: '3',
      src: '/placeholder-3.jpg',
      alt: 'Memory 3',
    },
    {
      id: '4',
      src: '/placeholder-4.jpg',
      alt: 'Memory 4',
    },
    {
      id: '5',
      src: '/placeholder-5.jpg',
      alt: 'Memory 5',
    },
    {
      id: '6',
      src: '/placeholder-6.jpg',
      alt: 'Memory 6',
    },
  ];

  const displayPhotos = photos.length > 0 ? photos : defaultPhotos;

  return (
    <section className="py-20 px-4 md:px-8 bg-gradient-to-b from-background to-secondary/5">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-foreground">
          Our Memories
        </h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto text-balance">
          Beautiful moments captured in time
        </p>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayPhotos.map((photo) => (
            <div
              key={photo.id}
              className="group relative aspect-square overflow-hidden rounded-2xl bg-muted cursor-pointer"
              onClick={() => setSelectedPhoto(photo.src)}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/20 group-hover:to-primary/40 transition-all duration-300 z-10" />
              <div className="absolute inset-0 scale-100 group-hover:scale-110 transition-transform duration-300 origin-center">
                <div className="w-full h-full bg-gradient-to-br from-accent/30 to-primary/30 flex items-center justify-center">
                  <span className="text-muted-foreground font-light">{photo.alt}</span>
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-black/40 transition-opacity duration-300 flex items-center justify-center z-20">
                <div className="text-white text-center">
                  <svg
                    className="w-8 h-8 mx-auto mb-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
                    />
                  </svg>
                  <span className="text-sm">View</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="relative max-w-4xl w-full max-h-[90vh] flex items-center justify-center">
            {/* Close button */}
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute -top-12 right-0 text-white hover:text-accent transition-colors"
              aria-label="Close lightbox"
            >
              <X size={32} />
            </button>

            {/* Photo placeholder */}
            <div className="w-full h-full bg-gradient-to-br from-accent/20 to-primary/20 rounded-lg flex items-center justify-center">
              <span className="text-white text-center">Photo Display Area</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
