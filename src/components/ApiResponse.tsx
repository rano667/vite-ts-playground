type ApiResponse<T> = {
  data: T;
  success: boolean;
  message?: string;
  error: string | null;
};

type User = {
  id: number;
  name: string;
};

async function fetchUsers(): Promise<ApiResponse<User[]>> {
  const res = await fetch("/api/users");
  return res.json();
}

// const response: ApiResponse<User[]> = await fetchUsers();

// const response: ApiResponse<User[]> = await axios.get<User[]>("/api/users").then(res => res.data[0].name);

// const apiGet = async <T>(url: string): Promise<T> => {
//   const res = await fetch(url)
//   return res.json()
// }
