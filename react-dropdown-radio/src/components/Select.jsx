import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

export default function Select({ options, value, onChange, placeholder = "Select an option" }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find(opt => opt.value === value);

  return (
    <div 
      className={`select-container ${isOpen ? 'open' : ''}`} 
      ref={containerRef}
    >
      <button 
        type="button"
        className={`select-trigger ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span>{selectedOption ? selectedOption.label : placeholder}</span>
        <ChevronDown size={18} className="select-dropdown-icon" />
      </button>

      <div className="select-dropdown" role="listbox">
        {options.map((option) => (
          <div
            key={option.value}
            className={`select-option ${value === option.value ? 'selected' : ''}`}
            role="option"
            aria-selected={value === option.value}
            onClick={() => {
              onChange(option.value);
              setIsOpen(false);
            }}
          >
            <span>{option.label}</span>
            {value === option.value && <Check size={16} />}
          </div>
        ))}
      </div>
    </div>
  );
}
