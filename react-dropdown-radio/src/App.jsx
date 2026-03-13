import { useState } from 'react';
import Select from './components/Select';
import RadioGroup from './components/RadioGroup';

const planOptions = [
  { value: 'HealthCard', label: 'Health Card', description: 'Health Card' },
  { value: 'VeteranCard', label: 'Veteran Card', description: 'Veteran Card' },
  { value: 'pensioner', label: 'Pensioner', description: 'Pensioner' }
];

const durationOptions = [
  { value: 'car 1', label: 'Pajero Sport' },
  { value: 'car 2', label: 'Range Rover' },
  { value: 'car 3', label: 'Ford Ranger' }
];

function App() {
  const [plan, setPlan] = useState('pro');
  const [duration, setDuration] = useState('annually');

  return (
    <div className="glass-panel">
      <h1 className="title">Apply your concessions</h1>
      
      <div className="form-group">
        <label className="form-label">Your Cars</label>
        <Select 
          options={durationOptions} 
          value={duration} 
          onChange={setDuration} 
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
