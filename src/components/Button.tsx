type ButtonProps = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
};

export const Button = ({ label, onClick, disabled }: ButtonProps) => {
  return (
    <button disabled={disabled} onClick={onClick}>
      {label}
    </button>
  );
};
