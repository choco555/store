import React, { useState } from 'react';
import './CompactSizeSelector.css';

interface SizeRange {
  id: string;
  label: string;
  menRange?: string;
  womenRange?: string;
  available: boolean;
}

interface CompactSizeSelectorProps {
  sizes?: SizeRange[];
  onSizeSelect?: (sizeId: string) => void;
  selectedSize?: string | null;
}

const CompactSizeSelector: React.FC<CompactSizeSelectorProps> = ({ 
  sizes = defaultSizeRanges,
  onSizeSelect,
  selectedSize 
}) => {
  const [selected, setSelected] = useState<string | null>(selectedSize || null);

  const handleSizeSelect = (sizeId: string) => {
    setSelected(sizeId);
    onSizeSelect?.(sizeId);
  };

  return (
    <div className="compact-size-selector">
      <h3 className="size-title">Choose Your Size:</h3>
      <div className="size-grid">
        {sizes.map((size) => (
          <button
            key={size.id}
            className={`size-btn ${selected === size.id ? 'selected' : ''} ${!size.available ? 'unavailable' : ''}`}
            onClick={() => size.available && handleSizeSelect(size.id)}
            disabled={!size.available}
          >
            {size.label}
          </button>
        ))}
      </div>
      <a href="#" className="size-guide-link">
        📏 Size Guide
      </a>
    </div>
  );
};

// Default size ranges matching the second image
const defaultSizeRanges: SizeRange[] = [
  { 
    id: 'w-5.5-6', 
    label: "Women's 5.5-6", 
    womenRange: "5.5-6",
    available: true 
  },
  { 
    id: 'w-6.5-7', 
    label: "Women's 6.5-7", 
    womenRange: "6.5-7",
    available: true 
  },
  { 
    id: 'm-6-6.5-w-7.5-8', 
    label: "Men's 6-6.5 / Women's 7.5-8", 
    menRange: "6-6.5",
    womenRange: "7.5-8",
    available: true 
  },
  { 
    id: 'm-7-7.5-w-8.5-9', 
    label: "Men's 7-7.5 / Women's 8.5-9", 
    menRange: "7-7.5",
    womenRange: "8.5-9",
    available: true 
  },
  { 
    id: 'm-8-8.5-w-9.5-10', 
    label: "Men's 8-8.5 / Women's 9.5-10", 
    menRange: "8-8.5",
    womenRange: "9.5-10",
    available: true 
  },
  { 
    id: 'm-9-9.5-w-10.5-11', 
    label: "Men's 9-9.5 / Women's 10.5-11", 
    menRange: "9-9.5",
    womenRange: "10.5-11",
    available: true 
  },
  { 
    id: 'm-10-10.5-w-11.5-12', 
    label: "Men's 10-10.5 / Women's 11.5-12", 
    menRange: "10-10.5",
    womenRange: "11.5-12",
    available: true 
  },
  { 
    id: 'm-11-11.5-w-12.5', 
    label: "Men's 11-11.5 / Women's 12.5", 
    menRange: "11-11.5",
    womenRange: "12.5",
    available: true 
  },
  { 
    id: 'm-12-12.5', 
    label: "Men's 12-12.5", 
    menRange: "12-12.5",
    available: true 
  },
  { 
    id: 'm-13-13.5', 
    label: "Men's 13-13.5", 
    menRange: "13-13.5",
    available: true 
  },
  { 
    id: 'm-14-14.5', 
    label: "Men's 14-14.5", 
    menRange: "14-14.5",
    available: true 
  },
  { 
    id: 'm-15-15.5', 
    label: "Men's 15-15.5", 
    menRange: "15-15.5",
    available: true 
  },
];

export default CompactSizeSelector;
