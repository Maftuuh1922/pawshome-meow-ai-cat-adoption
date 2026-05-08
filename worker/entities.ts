import { IndexedEntity } from "./core-utils";
import type { User, Cat, RescueCenter } from "@shared/types";
import { MOCK_CATS, MOCK_CENTERS, MOCK_USERS } from "@shared/mock-data";
/**
 * PawsHome Entities
 */
// USER ENTITY
export class UserEntity extends IndexedEntity<User> {
  static readonly entityName = "user";
  static readonly indexName = "users";
  static readonly initialState: User = { id: "", name: "" };
  static seedData = MOCK_USERS;
}
// CAT ENTITY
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
// RESCUE CENTER ENTITY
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