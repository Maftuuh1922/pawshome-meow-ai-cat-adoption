import { IndexedEntity } from "./core-utils";
import type { User, Cat, RescueCenter, AdoptionApplication, CommunityPost, HealthRecord } from "@shared/types";
import { MOCK_CATS, MOCK_CENTERS, MOCK_USERS } from "@shared/mock-data";
export class UserEntity extends IndexedEntity<User> {
  static readonly entityName = "user";
  static readonly indexName = "users";
  static readonly initialState: User = { id: "", name: "" };
  static seedData = MOCK_USERS;
}
export class CatEntity extends IndexedEntity<Cat> {
  static readonly entityName = "cat";
  static readonly indexName = "cats";
  static readonly initialState: Cat = {
    id: "",
    name: "",
    age: "",
    breed: "",
    personality: [],
    healthStatus: "Healthy",
    imageColor: "#FFFFFF",
    description: ""
  };
  static seedData = MOCK_CATS;
}
export class RescueCenterEntity extends IndexedEntity<RescueCenter> {
  static readonly entityName = "rescue-center";
  static readonly indexName = "rescue_centers";
  static readonly initialState: RescueCenter = {
    id: "",
    name: "",
    type: "Shelter",
    contact: "",
    address: "",
    urgency: "Normal"
  };
  static seedData = MOCK_CENTERS;
}
export class ApplicationEntity extends IndexedEntity<AdoptionApplication> {
  static readonly entityName = "application";
  static readonly indexName = "applications";
  static readonly initialState: AdoptionApplication = {
    id: "",
    catId: "",
    userId: "",
    status: "Pending",
    applicantName: "",
    experienceLevel: "Beginner",
    homeType: "Apartment",
    timestamp: ""
  };
}
export class PostEntity extends IndexedEntity<CommunityPost> {
  static readonly entityName = "community-post";
  static readonly indexName = "community_posts";
  static readonly initialState: CommunityPost = {
    id: "",
    title: "",
    content: "",
    authorName: "",
    authorAvatar: "🐱",
    likes: 0,
    tags: []
  };
  static seedData: CommunityPost[] = [
    {
      id: "p1",
      title: "First Day Home with Luna!",
      content: "She immediately found the highest shelf and claimed it as her throne. 10/10 roommate experience.",
      authorName: "Sarah M.",
      authorAvatar: "👧",
      likes: 42,
      tags: ["HappyEndings", "NewHome"]
    },
    {
      id: "p2",
      title: "Tip: Best scratching posts?",
      content: "Has anyone tried the cactus-shaped ones? My couch is starting to look a bit 'shabby chic'.",
      authorName: "Dave J.",
      authorAvatar: "👨",
      likes: 12,
      tags: ["Tips", "Help"]
    },
    {
      id: "p3",
      title: "The Zoomies at 3AM",
      content: "Why do they decide that the hallway is a Formula 1 track precisely when I fall asleep?",
      authorName: "CatLover99",
      authorAvatar: "😸",
      likes: 88,
      tags: ["Funny", "CatLife"]
    }
  ];
}
export class HealthRecordEntity extends IndexedEntity<HealthRecord> {
  static readonly entityName = "health-record";
  static readonly indexName = "health_records";
  static readonly initialState: HealthRecord = {
    id: "",
    catId: "",
    date: "",
    type: "Checkup",
    notes: ""
  };
}