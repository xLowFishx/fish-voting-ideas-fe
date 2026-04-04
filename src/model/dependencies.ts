import { IdeaActions } from './application/idea';
import { IdeaGateway } from "./infrastructure/idea";
import { HttpClient } from "./infrastructure/http-client";

const httpClient = new HttpClient();
const ideaGateway = new IdeaGateway(httpClient);
const ideaActions = new IdeaActions(ideaGateway);

export { ideaActions };