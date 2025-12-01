"use client";

import { useEffect, useState, useRef } from "react";
import { Animal } from "../data/animals";

interface AnimalAnimationProps {
  animal: Animal;
  onCancel: () => void;
}

export default function AnimalAnimation({ animal, onCancel }: AnimalAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [iconCount, setIconCount] = useState(1);
  const [isAnimating, setIsAnimating] = useState(true);
  const animationRef = useRef<number>();

  // For performance, limit representative count
  const getRepresentativeCount = (count: number): number => {
    if (count < 1000) return count;
    if (count < 10000) return 5000;
    if (count < 100000) return 30000;
    if (count < 1000000) return 100000;
    return 200000; // Max for performance
  };

  const representativeCount = getRepresentativeCount(animal.count);
  const iconsPerIcon = animal.count / representativeCount;

  useEffect(() => {
    if (!isAnimating) return;

    const startTime = Date.now();
    const duration = 8000;
    const targetScale = 0.005;
    const startScale = 1;

    const animate = () => {
      if (!isAnimating) {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
        return;
      }

      const elapsed = Date.now() - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);

      const currentScale = startScale + (targetScale - startScale) * eased;
      setScale(currentScale);

      // Calculate icon count - update every frame for smooth growth
      const currentCount = Math.floor(1 + (representativeCount - 1) * eased);
      setIconCount(currentCount);

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        setIsAnimating(false);
        setIconCount(representativeCount);
      }
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isAnimating, representativeCount]);

  const handleCancel = () => {
    setIsAnimating(false);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    onCancel();
  };

  // Calculate grid dimensions
  const iconSize = 18;
  const spacing = 22;
  const cols = typeof window !== "undefined" ? Math.floor(window.innerWidth / spacing) : 50;
  const totalIcons = Math.min(iconCount, representativeCount);
  const totalRows = Math.ceil(totalIcons / cols);
  
  // For performance, cap the number of rows we actually render
  // But make sure we show enough to see the growth
  const maxRowsToRender = 3000; // Increased to show more icons
  const rowsToRender = Math.min(totalRows, maxRowsToRender);

  const formatNumber = (num: number): string => {
    return new Intl.NumberFormat("fr-FR").format(num);
  };

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-blue-50 via-white to-orange-50 flex items-center justify-center overflow-hidden">
      {/* Cancel button */}
      <button
        onClick={handleCancel}
        className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-xl text-sm font-semibold text-gray-800 border border-gray-200 hover:bg-white transition-all z-50"
      >
        ✕ Fermer
      </button>

      {/* Animation container with zoom */}
      <div
        ref={containerRef}
        className="relative w-full h-full flex items-center justify-center"
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "center center",
          willChange: "transform",
        }}
      >
        {/* Grid of icons - this grows as iconCount increases */}
        <div
          className="absolute inset-0 overflow-hidden flex items-center justify-center"
          style={{
            opacity: scale < 0.5 ? 0.4 : 0.3,
          }}
        >
          <div
            className="p-2"
            style={{
              fontSize: `${iconSize}px`,
              lineHeight: `${spacing}px`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* Render rows - this will grow as iconCount increases */}
            {Array.from({ length: rowsToRender }).map((_, rowIndex) => {
              const startIdx = rowIndex * cols;
              const endIdx = Math.min(startIdx + cols, totalIcons);
              const rowIcons = endIdx - startIdx;
              
              if (rowIcons <= 0) return null;

              return (
                <div
                  key={rowIndex}
                  style={{
                    whiteSpace: "nowrap",
                    height: `${spacing}px`,
                    overflow: "hidden",
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  {animal.icon.repeat(rowIcons)}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Info overlay */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-sm px-8 py-4 rounded-full shadow-2xl text-center z-40">
        <div className="text-4xl md:text-6xl mb-2">{animal.icon}</div>
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-1">
          {formatNumber(Math.floor(iconCount * iconsPerIcon))}
        </h2>
        <p className="text-lg md:text-xl text-gray-600">
          {animal.description || `${animal.name} abattus en ${animal.year}`}
        </p>
        {iconCount < representativeCount && (
          <p className="text-sm text-gray-500 mt-2">...</p>
        )}
      </div>
    </div>
  );
}
