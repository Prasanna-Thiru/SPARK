export interface ContactEnquiry {
  id?: string;
  name: string;
  company?: string;
  email: string;
  phone: string;
  service: string;
  location?: string;
  projectDate?: string;
  budget?: string;
  message: string;
  createdAt?: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface NavItem {
  label: string;
  href: string;
}
