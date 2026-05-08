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
export interface AdoptionApplication {
  id: string;
  catId: string;
  userId: string;
  status: "Pending" | "Approved" | "Interview";
  applicantName: string;
  experienceLevel: "Beginner" | "Intermediate" | "Pro";
  homeType: "Apartment" | "House" | "Farm";
  timestamp: string;
}
export interface CommunityPost {
  id: string;
  title: string;
  content: string;
  authorName: string;
  authorAvatar: string; // Emoji
  likes: number;
  tags: string[];
}
export interface HealthRecord {
  id: string;
  catId: string;
  date: string;
  type: "Vaccination" | "Checkup" | "Surgery";
  notes: string;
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