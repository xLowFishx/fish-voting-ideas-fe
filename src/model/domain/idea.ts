export type IdeaT ={
  name: string,
  title: string,
  description: string,
}

export const ideaValidation = (idea: IdeaT): { isValid: boolean, errors: string[] } => {
  const errors: string[] = [];

  if (!idea) return { isValid: false, errors: ["Idea payload is required"] };
  if (!idea.name?.trim()) errors.push("name is required");
  if (!idea.title?.trim()) errors.push("title is required");
  if (!idea.description?.trim()) errors.push("description is required");

  return {
    isValid: errors.length === 0,
    errors
  }
};
