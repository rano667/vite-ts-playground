import { useState } from "react";

type FormState = {
  email: string;
  age: number;
};

export const EmployeeForm = () => {
  const [form, setForm] = useState<FormState>({ email: "", age: 0 });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "age" ? Number(value) : value,
    }));
  };
  return (
    <form>
      <input
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
      />
      <input
        type="number"
        name="age"
        value={form.age}
        onChange={handleChange}
      />
    </form>
  );
};
