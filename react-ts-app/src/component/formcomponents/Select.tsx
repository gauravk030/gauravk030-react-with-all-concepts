interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  children: React.ReactNode;
}
export const Select: React.FC<SelectProps> = ({ label, children, ...props }) => (
  <div className="mb-3">
    <label className="block mb-1 font-medium">{label}</label>
    <select
      {...props}
      className="border rounded px-3 py-2 w-full focus:outline-none focus:ring"
    >
      {children}
    </select>
  </div>
);