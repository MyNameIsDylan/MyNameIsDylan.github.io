import { defineConfig } from "astro/config";

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
const isUserOrOrganizationSite = repositoryName.endsWith(".github.io");

export default defineConfig({
  site: process.env.SITE_URL ?? "https://example.github.io",
  base:
    process.env.GITHUB_ACTIONS === "true" && repositoryName && !isUserOrOrganizationSite
      ? `/${repositoryName}`
      : "/",
});
