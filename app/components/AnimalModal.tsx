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

  const iconsPerRow = 5; // 5 animals per line
  const totalAnimalsToShow = 10000; // Always show exactly 10000 animals
  const totalRows = Math.ceil(totalAnimalsToShow / iconsPerRow);
  const animalsPerStack = 50; // Separator every 50 animals
  const rowsPerStack = animalsPerStack / iconsPerRow; // 10 rows per stack

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateVisibleRange = () => {
      const scrollTop = container.scrollTop;
      const containerHeight = container.clientHeight;
      const scrollHeight = container.scrollHeight;
      const rowHeight = 60; // Height of each row
      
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
  }, [totalRows]);

  const formatNumber = (num: number): string => {
    return new Intl.NumberFormat("fr-FR").format(num);
  };

  const percentage = (totalAnimalsToShow / animal.count) * 100;

  // Generate rows to render (only visible ones)
  const rowsToRender = Math.max(0, visibleRange.end - visibleRange.start);
  const spacerHeight = visibleRange.start * 60; // Height of rows above visible area

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-5xl">{animal.icon}</div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {formatNumber(animal.count)}
              </h2>
              <p className="text-gray-600">
                {animal.description || `${animal.name} abattus en ${animal.year}`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl font-bold w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Scrollable content */}
        <div
          ref={containerRef}
          className="flex-1 overflow-y-auto p-6 relative"
          style={{
            height: "60vh",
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
                <div key={rowIndex} className="relative">
                  {/* Separator line before first row of each stack */}
                  {isFirstRowOfStack && stackNumber > 0 && (
                    <div className="absolute top-0 left-0 right-0 h-px bg-gray-400 -mt-1" />
                  )}
                  
                  <div className="flex items-center gap-4">
                    {/* Number on the left - show every 50 animals */}
                    {isFirstRowOfStack ? (
                      <div className="w-20 text-right text-sm font-semibold text-gray-600">
                        {formatNumber(animalsSeen)}
                      </div>
                    ) : (
                      <div className="w-20" /> // Spacer to align animals
                    )}
                    
                    {/* Animals */}
                    <div className="flex gap-2 justify-start items-center flex-1">
                      {Array.from({ length: rowIcons }).map((_, iconIdx) => (
                        <span
                          key={iconIdx}
                          className="text-4xl"
                          style={{ display: "inline-block", width: "60px", textAlign: "center" }}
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
                height: `${(totalRows - visibleRange.end) * 60}px`,
              }}
              aria-hidden="true"
            />
          )}

          {/* End message - always rendered, shown when scrolled to bottom */}
          <div 
            className={`mt-8 p-6 bg-gradient-to-r from-orange-100 to-pink-100 rounded-xl border-2 border-orange-300 transition-opacity duration-300 ${
              isAtEnd ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <p className="text-lg font-semibold text-gray-900 mb-2">
              Vous avez vu {formatNumber(totalAnimalsToShow)} animaux
            </p>
            <p className="text-base text-gray-700">
              Cela représente <span className="font-bold text-orange-600">{percentage.toFixed(4)}%</span> du total de {formatNumber(animal.count)} animaux abattus
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
