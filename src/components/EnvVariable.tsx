interface ImportMetaEnv {
  readonly VITE_API_URL: string;
}

const apiUrl = import.meta.env.VITE_API_URL;
