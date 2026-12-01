import markdown from "./atlas-crm-smart-migrator.md?raw";
import cover from "@/assets/atlas-crm-migration-cover.jpg.asset.json";
import migrator from "@/assets/atlas-crm-migrator.png.asset.json";
import company from "@/assets/atlas-crm-company.png.asset.json";
import overview from "@/assets/atlas-crm-overview.png.asset.json";

export const atlasCrmSmartMigrator = {
  id: "move-to-atlas-crm-frictionlessly-smart-migrator",
  title: "Make the Move to Atlas CRM Without Friction: Meet Our New Smart Migrator",
  excerpt: "Discover Quabu's puente/crm: intelligent mapping, automatic data enrichment and ongoing synchronization for a safe, frictionless move to Atlas CRM.",
  content: markdown
    .replaceAll("ATLAS_CRM_MIGRATOR_IMAGE", migrator.url)
    .replaceAll("ATLAS_CRM_COMPANY_IMAGE", company.url)
    .replaceAll("ATLAS_CRM_OVERVIEW_IMAGE", overview.url),
  category: "News",
  categoryKey: "news",
  date: "December 1, 2026",
  readTime: "3 min read",
  image: cover.url,
  featured: true,
  author: "Quabu Team",
  tags: ["Atlas CRM", "Avisi Apps", "Jira Cloud", "Confluence", "Data Migration", "Quabu"],
};