import Select from '../ui/Select.jsx';
import { FUEL_TYPES } from '../../constants/formOptions.js';

export default function FuelTypeSelect({ value, onChange, error }) {
  return (
    <Select
      id="fuelType"
      label="Fuel Type"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      options={FUEL_TYPES}
      error={error}
    />
  );
}
