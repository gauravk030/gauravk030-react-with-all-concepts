interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  children: React.ReactNode;
}
export const Form: React.FC<FormProps> = ({ children, ...props }) => (
  <form {...props} className="space-y-4">
    {children}
  </form>
);