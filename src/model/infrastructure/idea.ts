import { IdeaT } from "../domain/idea";
import { IdeaGatewayI } from "../ports";
import { HttpClient, HttpClientI } from "./http-client";

export class IdeaGateway implements IdeaGatewayI {
  private readonly httpClient: HttpClientI;
  private readonly URL_SAVE_IDEA: string = '/save-idea/';

  constructor(httpClient: HttpClientI = new HttpClient()) {
    this.httpClient = httpClient;
  }

  async save(idea: IdeaT): Promise<Response> {
    const stringifiedIdea = JSON.stringify(idea);
    return await this.httpClient.post(this.URL_SAVE_IDEA, { body: stringifiedIdea })
  }
}
