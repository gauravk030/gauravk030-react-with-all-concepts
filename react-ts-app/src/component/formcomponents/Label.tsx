interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  children: React.ReactNode;
}
export const Label: React.FC<LabelProps> = ({ children, ...props }) => (
  <label {...props} className="block mb-1 font-medium">
    {children}
  </label>
);