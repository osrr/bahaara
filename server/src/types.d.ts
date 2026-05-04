export interface UserType {
  id: String;
  email: String;
  name: String;
}

export type AddProfileSkillDTO = {
  skillName: string;
  level: string;
};
