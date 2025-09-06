interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}
export const Textarea: React.FC<TextareaProps> = ({ label, ...props }) => (
  <div className="mb-3">
    <label className="block mb-1 font-medium">{label}</label>
    <textarea
      {...props}
      className="border rounded px-3 py-2 w-full focus:outline-none focus:ring"
    />
  </div>
);