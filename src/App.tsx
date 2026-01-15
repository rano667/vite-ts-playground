import { useState } from "react";
import { UserCard } from "./components/UserCard";

type User = {
  id: number;
  name: string;
  age: number;
  isAdmin: boolean;
};

const user: User = {
  id: 1,
  name: "Ranjan",
  age: 27,
  isAdmin: true,
};

function App() {
  const [count, setCount] = useState<number>(0);
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    console.log("Button clicked!", e.currentTarget);
  };

  return (
    <div>
      <h1>Hello {user.name}</h1>
      <p>Admin: {user.isAdmin ? " Yes" : "No"}</p>
      <UserCard name={user.name} age={user.age} />
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      <button onClick={handleClick}>Click me</button>
    </div>
  );
}
export default App;
