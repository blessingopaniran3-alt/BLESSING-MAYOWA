
export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  title: string;
  imageUrl: string;
}

export interface Specialization {
  title: string;
  description: string;
}

export interface ClientProfile {
  id: string;
  industry: string;
  role: string;
  imageUrl: string;
}
