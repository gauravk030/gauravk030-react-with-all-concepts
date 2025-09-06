interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}
export const Input: React.FC<InputProps> = ({ label, ...props }) => (
  <div className="mb-3">
    <label className="block mb-1 font-medium">{label}</label>
    <input
      {...props}
      className="border rounded px-3 py-2 w-full focus:outline-none focus:ring"
    />
  </div>
);