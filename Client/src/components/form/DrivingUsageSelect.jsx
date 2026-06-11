import Select from '../ui/Select.jsx';
import { DRIVING_USAGES } from '../../constants/formOptions.js';

export default function DrivingUsageSelect({ value, onChange, error }) {
  return (
    <Select
      id="drivingUsage"
      label="Driving Usage"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      options={DRIVING_USAGES}
      error={error}
    />
  );
}
