export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
export interface User {
  id: string;
  name: string;
}
export interface Cat {
  id: string;
  name: string;
  age: string;
  breed: string;
  personality: string[];
  healthStatus: "Healthy" | "Vaccinated" | "Special Needs";
  imageColor: string;
  description: string;
}
export interface RescueCenter {
  id: string;
  name: string;
  type: "Shelter" | "Clinic" | "Volunteer Group";
  contact: string;
  address: string;
  urgency: "Normal" | "High";
}
export interface Chat {
  id: string;
  title: string;
}
export interface ChatMessage {
  id: string;
  chatId: string;
  userId: string;
  text: string;
  ts: number;
}