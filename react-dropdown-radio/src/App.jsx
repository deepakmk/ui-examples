import { useState, useEffect } from 'react';
import Select from './components/Select';
import RadioGroup from './components/RadioGroup';

const planOptions = [
  { value: 'HealthCard', label: 'Health Card', description: 'Health Card' },
  { value: 'VeteranCard', label: 'Veteran Card', description: 'Veteran Card' },
  { value: 'pensioner', label: 'Pensioner', description: 'Pensioner' }
];

function App() {
  const [plan, setPlan] = useState('pro');
  const [car, setCar] = useState('');
  const [cars, setCars] = useState([]);

  useEffect(() => {
    fetch('/cars')
      .then(res => res.json())
      .then(data => {
        const carOptions = data.map(item => ({
          value: item.id.toString(),
          label: `${item.carModel} (${item.year})`
        }));
        setCars(carOptions);
      })
      .catch(err => console.error("Failed to fetch cars", err));
  }, []);

  return (
    <div className="glass-panel">
      <h1 className="title">Apply your concessions</h1>
      
      <div className="form-group">
        <label className="form-label">Your Cars</label>
        <Select 
          options={cars} 
          value={car} 
          onChange={setCar} 
          placeholder="Choose your car"
        />
        <span className="helper-text">You can change this later from settings.</span>
      </div>

      <div className="form-group">
        <label className="form-label">Concession type</label>
        <RadioGroup 
          options={planOptions} 
          value={plan} 
          onChange={setPlan} 
          name="subscription_plan"
        />
      </div>

      <button className="next-button">Next</button>
    </div>
  );
}

export default App;
