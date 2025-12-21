export interface RegisterInput {
  name: string;
  surname: string;
  email: string;
  password: string;
}

export interface RegisterResponse {
  register: {
    id: string;
  };
}

export interface RegisterFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterResponse {
  id: string;
}

export interface LoginData {
  login: RegisterResponse;
}