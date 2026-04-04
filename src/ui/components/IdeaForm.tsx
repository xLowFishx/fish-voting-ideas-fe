import { ideaActions } from "../../model/dependencies";

const IdeaForm = () => {
  const handleClick = async () => {
    const idea = {
      name: "John Doe",
      title: "New Idea",
      description: "This is a new idea."
    };

    try {
      await ideaActions.register(idea);
      alert("Idea registered successfully!");
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      alert(`Failed to register idea: ${message}`);
    }
  };

  return <button onClick={handleClick}> Register Idea </button>
}

export { IdeaForm };
