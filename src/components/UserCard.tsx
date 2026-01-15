type UserCardProps = {
  name: string;
  age?: number;
};

export const UserCard = ({ name, age }: UserCardProps) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "8px" }}>
      <p>Name: {name}</p>
      {age && <p>Age: {age}</p>}
    </div>
  );
};
