type CardProps = {
  title: string;
  children: React.ReactNode;
};

type Role = "admin" | "user" | "viewer"

type User = {
  name: string
  role: Role
}

type State = {
  count: number;
};

type Action = { type: "increment" } | { type: "decrement" } | { type: "reset" };

export const Card = ({ title, children }: CardProps) => {
  return (
    <div>
      <h3>{title}</h3>
      {children}
    </div>
  );
};
