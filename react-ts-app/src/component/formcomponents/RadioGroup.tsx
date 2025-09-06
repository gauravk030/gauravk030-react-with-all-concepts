interface RadioOption {
  label: string;
  value: string;
}
interface RadioGroupProps {
  label: string;
  name: string;
  options: RadioOption[];
  onChange?: (value: string) => void;
}
export const RadioGroup: React.FC<RadioGroupProps> = ({
  label,
  name,
  options,
  onChange,
}) => (
  <div className="mb-3">
    <p className="block mb-1 font-medium">{label}</p>
    {options.map((opt) => (
      <label key={opt.value} className="mr-4">
        <input
          type="radio"
          name={name}
          value={opt.value}
          onChange={(e) => onChange?.(e.target.value)}
          className="mr-1"
        />
        {opt.label}
      </label>
    ))}
  </div>
);