export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  full_name: string;
  bio: string;
  profile_picture: string | null;
  date_joined: string;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (token: string) => Promise<void>;
  logout: () => void;
  googleLogin: (credentialResponse: any) => Promise<void>;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password1: string;
  password2: string;
  first_name?: string;
  last_name?: string;
}
