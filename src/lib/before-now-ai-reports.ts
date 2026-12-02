import markdown from "./before-now-ai-reports.md?raw";
import cover from "@/assets/before-now-ai-reports-cover.png.asset.json";
import processImage from "@/assets/before-now-ai-reports-process.jpg.asset.json";
import ecosystemImage from "@/assets/before-now-ai-reports-ecosystem.jpg.asset.json";

export const beforeNowAiReports = {
  id: "before-now-1-how-ai-changed-reporting",
  title: "Before / Now #1: How AI Has Changed the Way We Create Reports",
  excerpt: "The first installment of Quabu's Before / Now series: how AI, Rovo and Atlassian's Teamwork Graph have transformed reporting, from templates and PowerPoints to simply asking.",
  content: markdown
    .replaceAll("BEFORE_NOW_PROCESS_IMAGE", processImage.url)
    .replaceAll("BEFORE_NOW_ECOSYSTEM_IMAGE", ecosystemImage.url),
  category: "Articles",
  categoryKey: "articles",
  date: "December 2, 2026",
  readTime: "4 min read",
  image: cover.url,
  featured: true,
  author: "Quabu Team",
  tags: ["Atlassian Rovo", "Teamwork Graph", "Confluence", "Atlassian MCP", "AI", "Reporting", "Quabu"],
};
