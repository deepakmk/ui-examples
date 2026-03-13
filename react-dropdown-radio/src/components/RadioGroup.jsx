export default function RadioGroup({ options, value, onChange, name }) {
  return (
    <div className="radio-group" role="radiogroup">
      {options.map((option) => {
        const isSelected = value === option.value;
        return (
          <label 
            key={option.value} 
            className={`radio-label ${isSelected ? 'selected' : ''}`}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={isSelected}
              onChange={(e) => onChange(e.target.value)}
              className="radio-input"
            />
            <div className="radio-indicator" />
            <div className="radio-text-container">
              <span className="radio-title">{option.label}</span>
              {option.description && (
                <span className="radio-description">{option.description}</span>
              )}
            </div>
          </label>
        );
      })}
    </div>
  );
}
