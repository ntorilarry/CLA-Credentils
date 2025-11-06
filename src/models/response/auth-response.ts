export interface University {
  id: number;
  name: string;
  address: string;
  city: string;
  state: string;
  zipcode: string | null;
  country: string;
  phone: string;
  avatar: string;
  website: string;
}

export interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  university: University;
  user_type: string;
  completed_onboarding: boolean;
}

export interface LoginResponse {
  data: {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    access_token: string;
    university: University;
    user_type: string;
    completed_onboarding: boolean;
  };
}

export interface ErrorResponse {
  message: string;
  errors: {
    email: string[];
  };
}
