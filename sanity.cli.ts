import { defineCliConfig } from "sanity/cli";

// Lets `npx sanity …` commands (cors, tokens, exec) find this project.
export default defineCliConfig({
  api: { projectId: "u1a2ilg5", dataset: "production" },
});
