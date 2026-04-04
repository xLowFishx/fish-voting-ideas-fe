import { IdeaT } from "./domain/idea";

export interface IdeaPortI {
  register: (idea: IdeaT) => Promise<Response>;
}

export interface IdeaGatewayI {
  save: (idea: IdeaT) => Promise<Response>
};
