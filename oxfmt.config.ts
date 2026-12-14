import { defineConfig } from "oxfmt";

export default defineConfig({
	ignorePatterns: [
		"pnpm-lock.yaml",
		".astro/**",
		".agents/skills/**",
		".claude/skills/**",
		".github/skills/**",
		"**/dist/**",
		"**/reports/**",
	],
	printWidth: 80,
	useTabs: true,
	sortImports: {
		order: "asc",
		groups: [
			["builtin"],
			["external"],
			["internal", "subpath"],
			["parent"],
			["sibling", "index"],
			["type"],
		],
	},
	overrides: [
		{ files: ["*.{json,jsonc}"], options: { trailingComma: "none" } },
		{ files: ["*.astro"], options: { astro: true } },
		{ files: ["pnpm-workspace.yaml"], options: { singleQuote: true } },
	],
});
