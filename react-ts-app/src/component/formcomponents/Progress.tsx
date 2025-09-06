interface ProgressProps extends React.ProgressHTMLAttributes<HTMLProgressElement> {
  label?: string;
}
export const Progress: React.FC<ProgressProps> = ({ label, ...props }) => (
  <div className="mb-3">
    {label && <label className="block mb-1 font-medium">{label}</label>}
    <progress {...props} className="w-full h-4" />
  </div>
);