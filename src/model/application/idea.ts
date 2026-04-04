import { IdeaGatewayI, IdeaPortI } from "../ports";
import { IdeaT, ideaValidation } from "../domain/idea";

export class IdeaActions implements IdeaPortI {
  private readonly ideaGateway: IdeaGatewayI;
  
  constructor(ideaGateway: IdeaGatewayI) {
    this.ideaGateway = ideaGateway
  }

  async register (idea: IdeaT): Promise<Response> {
    const { isValid, errors } = ideaValidation(idea);

    if (!isValid) {
      const errorMessage = `Invalid idea: ${errors.join(", ")}`;
      throw new Error(errorMessage);
    }

    return await this.ideaGateway.save(idea);
  }
}