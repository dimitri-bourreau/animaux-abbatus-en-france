"use client";

import { Animal } from "../data/animals";
import { useEffect, useRef, useState } from "react";

interface AnimalModalProps {
  animal: Animal;
  onClose: () => void;
}

export default function AnimalModal({ animal, onClose }: AnimalModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visibleRange, setVisibleRange] = useState({ start: 0, end: 0 });
  const [isAtEnd, setIsAtEnd] = useState(false);

  // Always 5 animals per row
  const iconsPerRow = 5;
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const updateResponsive = () => {
      setIsMobile(window.innerWidth < 640);
    };
    updateResponsive();
    window.addEventListener("resize", updateResponsive);
    return () => window.removeEventListener("resize", updateResponsive);
  }, []);
  const totalAnimalsToShow = 10000; // Always show exactly 10000 animals
  const totalRows = Math.ceil(totalAnimalsToShow / iconsPerRow);
  const animalsPerStack = 50; // Separator every 50 animals
  const rowsPerStack = animalsPerStack / iconsPerRow; // 10 rows per stack

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const rowHeight = isMobile ? 48 : 60;

    const updateVisibleRange = () => {
      const scrollTop = container.scrollTop;
      const containerHeight = container.clientHeight;
      const scrollHeight = container.scrollHeight;
      
      // Check if at end - more lenient threshold
      const threshold = 100; // 100px threshold for better detection
      const isScrolledToEnd = scrollTop + containerHeight >= scrollHeight - threshold;
      setIsAtEnd(isScrolledToEnd);
      
      // Calculate visible rows with buffer
      const buffer = 5; // Render 5 extra rows above and below
      const startRow = Math.max(0, Math.floor(scrollTop / rowHeight) - buffer);
      const endRow = Math.min(
        totalRows,
        Math.ceil((scrollTop + containerHeight) / rowHeight) + buffer
      );

      setVisibleRange({ start: startRow, end: endRow });
    };

    // Initial check
    const checkInitial = () => {
      updateVisibleRange();
      // Also check after a small delay to ensure DOM is ready
      setTimeout(updateVisibleRange, 100);
    };

    checkInitial();
    container.addEventListener("scroll", updateVisibleRange, { passive: true });
    window.addEventListener("resize", updateVisibleRange);

    return () => {
      container.removeEventListener("scroll", updateVisibleRange);
      window.removeEventListener("resize", updateVisibleRange);
    };
  }, [totalRows, isMobile]);

  const formatNumber = (num: number): string => {
    return new Intl.NumberFormat("fr-FR").format(num);
  };

  const percentage = (totalAnimalsToShow / animal.count) * 100;
  
  // Calculate scroll statistics
  const numberOfScrollsNeeded = Math.ceil(animal.count / totalAnimalsToShow);
  const averageScrollTime = 45; // Average time in seconds to scroll through 10000 animals
  const totalTimeNeeded = (averageScrollTime * numberOfScrollsNeeded) / 60; // in minutes
  
  const formatTime = (minutes: number): string => {
    if (minutes < 60) {
      return `${Math.round(minutes)} minute${Math.round(minutes) !== 1 ? 's' : ''}`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = Math.round(minutes % 60);
    if (mins === 0) {
      return `${hours} heure${hours !== 1 ? 's' : ''}`;
    }
    return `${hours} heure${hours !== 1 ? 's' : ''} et ${mins} minute${mins !== 1 ? 's' : ''}`;
  };

  // Generate rows to render (only visible ones)
  const rowsToRender = Math.max(0, visibleRange.end - visibleRange.start);
  const rowHeight = isMobile ? 48 : 60;
  const spacerHeight = visibleRange.start * rowHeight; // Height of rows above visible area

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-4xl max-h-[95vh] sm:max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-gray-200 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
            <div className="text-3xl sm:text-4xl md:text-5xl flex-shrink-0">{animal.icon}</div>
            <div className="min-w-0 flex-1">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 truncate">
                {formatNumber(animal.count)}
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-gray-600 truncate">
                {animal.description || `${animal.name} abattus en ${animal.year}`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 active:text-gray-600 md:hover:text-gray-600 text-xl sm:text-2xl font-bold w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full active:bg-gray-100 md:hover:bg-gray-100 transition-colors flex-shrink-0 touch-manipulation"
            aria-label="Fermer"
          >
            ✕
          </button>
        </div>

        {/* Scrollable content */}
        <div
          ref={containerRef}
          className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6 relative"
          style={{
            height: "calc(95vh - 80px)",
          }}
        >
          {/* Spacer for rows above visible area */}
          {spacerHeight > 0 && (
            <div style={{ height: `${spacerHeight}px` }} aria-hidden="true" />
          )}

          {/* Render only visible rows */}
          <div className="flex flex-col gap-2 relative z-10">
            {Array.from({ length: rowsToRender }).map((_, index) => {
              const rowIndex = visibleRange.start + index;
              const startIdx = rowIndex * iconsPerRow;
              const endIdx = Math.min(startIdx + iconsPerRow, totalAnimalsToShow);
              const rowIcons = endIdx - startIdx;

              if (rowIcons <= 0) return null;

              // Calculate which stack this row belongs to
              const stackNumber = Math.floor(startIdx / animalsPerStack);
              const isFirstRowOfStack = startIdx % animalsPerStack === 0;
              const animalsSeen = startIdx;

              return (
                <div key={rowIndex} className="relative" style={{ minHeight: "48px", display: "flex", alignItems: "center" }}>
                  {/* Separator line before first row of each stack */}
                  {isFirstRowOfStack && stackNumber > 0 && (
                    <div className="absolute top-0 left-0 right-0 h-px bg-gray-400" />
                  )}
                  
                  <div className="flex items-center gap-2 sm:gap-4 w-full">
                    {/* Number on the left - show every 50 animals */}
                    {isFirstRowOfStack ? (
                      <div className="w-12 sm:w-16 md:w-20 text-right text-xs sm:text-sm font-semibold text-gray-600 flex-shrink-0">
                        {formatNumber(animalsSeen)}
                      </div>
                    ) : (
                      <div className="w-12 sm:w-16 md:w-20 flex-shrink-0" /> // Spacer to align animals
                    )}
                    
                    {/* Animals */}
                    <div className="flex gap-1 sm:gap-2 justify-start items-center flex-1 flex-wrap">
                      {Array.from({ length: rowIcons }).map((_, iconIdx) => (
                        <span
                          key={iconIdx}
                          className="text-2xl sm:text-3xl md:text-4xl flex-shrink-0"
                          style={{ 
                            display: "inline-block", 
                            width: isMobile ? "32px" : "48px", 
                            textAlign: "center",
                            lineHeight: 1
                          }}
                        >
                          {animal.icon}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Spacer for rows below visible area */}
          {visibleRange.end < totalRows && (
            <div
              style={{
                height: `${(totalRows - visibleRange.end) * rowHeight}px`,
              }}
              aria-hidden="true"
            />
          )}

          {/* End message - always rendered, shown when scrolled to bottom */}
          <div 
            className={`mt-4 sm:mt-6 md:mt-8 p-4 sm:p-5 md:p-6 bg-gradient-to-r from-orange-100 to-pink-100 rounded-lg sm:rounded-xl border-2 border-orange-300 transition-opacity duration-300 ${
              isAtEnd ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <p className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
              Vous avez vu {formatNumber(totalAnimalsToShow)} animaux
            </p>
            <p className="text-sm sm:text-base text-gray-700 mb-3">
              Cela représente <span className="font-bold text-orange-600">{percentage.toFixed(4)}%</span> du total de {formatNumber(animal.count)} animaux abattus
            </p>
            <div className="pt-3 border-t border-orange-300">
              <p className="text-sm sm:text-base font-semibold text-gray-900">
                Pour voir tous les animaux, vous devriez avoir défilé <span className="text-orange-600">{formatNumber(numberOfScrollsNeeded)} fois</span> plus.
              </p>
              <p className="text-xs sm:text-sm text-gray-600 mt-2">
                Au rythme moyen de défilement, il vous faudrait environ <span className="font-semibold">{formatTime(totalTimeNeeded)}</span> pour parcourir la liste complète.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
