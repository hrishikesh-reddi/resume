
import { PERSONAL_INFO, EDUCATION, HACKATHONS, CERTIFICATIONS, SKILLS, RESEARCH_CONTENT, BLOG_POSTS } from "../constants";

// Simulated responses for the portfolio demo
const SIMULATED_RESPONSES: Record<string, string> = {
  "default": "I am currently running in offline simulation mode. I can tell you about Hrishikesh's projects, research in AI agents, or his academic background at Mahindra University.",
  "about": `Hrishikesh is a ${PERSONAL_INFO.role} with a focus on ${PERSONAL_INFO.objective}. He is passionate about ${SKILLS.slice(0, 3).join(', ')}.`,
  "projects": `Hrishikesh has worked on several key projects like ${HACKATHONS.map(h => h.title).join(', ')}. Ask me about a specific one!`,
  "research": `His research focuses on ${RESEARCH_CONTENT.focus}. Vision: ${RESEARCH_CONTENT.vision}`,
  "contact": `You can reach him at ${PERSONAL_INFO.email} or find him on LinkedIn.`,
  "skills": `He is proficient in ${SKILLS.join(', ')}.`,
  "education": `He is studying at ${EDUCATION[0].institution}, pursuing ${EDUCATION[0].degree}.`
};

export const chatWithHrishikesh = async (message: string) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  const lowerMsg = message.toLowerCase();

  if (lowerMsg.includes("project") || lowerMsg.includes("hackathon")) return SIMULATED_RESPONSES["projects"];
  if (lowerMsg.includes("research") || lowerMsg.includes("agent")) return SIMULATED_RESPONSES["research"];
  if (lowerMsg.includes("skill") || lowerMsg.includes("tech")) return SIMULATED_RESPONSES["skills"];
  if (lowerMsg.includes("contact") || lowerMsg.includes("email") || lowerMsg.includes("reach")) return SIMULATED_RESPONSES["contact"];
  if (lowerMsg.includes("education") || lowerMsg.includes("study") || lowerMsg.includes("college")) return SIMULATED_RESPONSES["education"];
  if (lowerMsg.includes("about") || lowerMsg.includes("who")) return SIMULATED_RESPONSES["about"];

  return SIMULATED_RESPONSES["default"];
};
