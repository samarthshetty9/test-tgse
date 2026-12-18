'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';

const galleryImages = [
    { src: '/gallery/DSC_7167.JPG', alt: 'Students at a TGSE school event in Dharwad' },
    { src: '/gallery/DSC_8067.JPG', alt: 'Students at a TGSE school celebration in Dharwad' },
    { src: '/gallery/DSC_8073.JPG', alt: 'Students on stage at a TGSE school event' },
    { src: '/gallery/DSC_8077.JPG', alt: 'Students and teachers at a TGSE school gathering' },
    { src: '/gallery/IMG-20191221-WA0050.jpg', alt: 'Students taking part in an activity at TGSE' },
    { src: '/gallery/IMG-20200204-WA0019.jpg', alt: 'Students working together on a classroom activity at TGSE' },
    { src: '/gallery/IMG20190919122136.jpg', alt: 'Students in the TGSE school ground, Dharwad' },
    { src: '/gallery/IMG20191214112557.jpg', alt: 'Students during a school day at TGSE, Dharwad' },
    { src: '/gallery/IMG_20190711_145936.jpg', alt: 'Students at a TGSE co-curricular activity' },
    { src: '/gallery/IMG_20190713_121529.jpg', alt: 'Students taking part in a TGSE school programme' },
    { src: '/gallery/IMG_20190720_115815.jpg', alt: 'Students on stage at a TGSE school function' },
    { src: '/gallery/WhatsApp Image 2026-01-19 at 2.11.11 PM.jpeg', alt: 'A moment from school life at TGSE, Dharwad' },
    { src: '/gallery/WhatsApp Image 2026-01-19 at 2.11.15 PM (1).jpeg', alt: 'Students together at TGSE, Dharwad' },
    { src: '/1.jpeg', alt: 'Students at TGSE, Dharwad' },
    { src: '/2.jpeg', alt: 'Students at a TGSE school event, Dharwad' },
    { src: '/3.jpg', alt: 'Students at TGSE, Dharwad' },
];

const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    return (
        <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-8">
                <h2 className="sr-only">Photographs from The Global School of Excellence, Dharwad</h2>

                {/* Gallery Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {galleryImages.map((image, index) => (
                        <div
                            key={index}
                            className={`relative aspect-square rounded-2xl overflow-hidden shadow-lg cursor-pointer group hover:shadow-2xl transition-all duration-300 animate-scale-in`}
                            style={{ animationDelay: `${index * 0.05}s` }}
                            onClick={() => setSelectedImage(image)}
                        >
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-[#5D1528]/0 group-hover:bg-[#5D1528]/30 transition-colors duration-300 flex items-center justify-center">
                                <span className="text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    View
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Lightbox Modal */}
                {selectedImage && (
                    <div
                        className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fade-in"
                        onClick={() => setSelectedImage(null)}
                    >
                        <button
                            className="absolute top-6 right-6 text-white hover:text-[#F3D03E] transition-colors"
                            onClick={() => setSelectedImage(null)}
                        >
                            <X size={40} />
                        </button>
                        <img
                            src={selectedImage.src}
                            alt={selectedImage.alt}
                            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        />
                    </div>
                )}
            </div>
        </section>
    );
};

export default Gallery;
