import js from "@eslint/js";
import astro from "eslint-plugin-astro";
import tailwindcss from "eslint-plugin-better-tailwindcss";
import jsxA11y from "eslint-plugin-jsx-a11y";
import unicorn from "eslint-plugin-unicorn";
import { defineConfig } from "eslint/config";
import * as tsEslint from "typescript-eslint";

export default defineConfig(
	{ ignores: [".astro/*", "dist/"] },

	{
		linterOptions: { reportUnusedDisableDirectives: true },
		languageOptions: { parserOptions: { projectService: true } },
	},

	js.configs.recommended,
	tsEslint.configs.strictTypeChecked,
	tsEslint.configs.stylisticTypeChecked,

	{
		plugins: { unicorn },
		rules: {
			camelcase: "off",
			curly: ["error", "multi-line", "consistent"],
			"no-console": "off",
			"no-restricted-syntax": [
				"error",
				{ selector: "TSEnumDeclaration", message: "Avoid using enums" },
			],
			"no-unreachable": "error",
			"@typescript-eslint/consistent-type-definitions": ["error", "interface"],
			"@typescript-eslint/consistent-type-imports": "error",
			"@typescript-eslint/member-ordering": ["error"],
			"@typescript-eslint/restrict-template-expressions": [
				"error",
				{ allowNumber: true },
			],
			"no-shadow": "off",
			"@typescript-eslint/no-shadow": [
				"error",
				{
					ignoreTypeValueShadow: false,
					ignoreFunctionTypeParameterNameValueShadow: true,
				},
			],
			"no-unused-vars": "off",
			"@typescript-eslint/no-unused-vars": [
				"error",
				{
					args: "all",
					argsIgnorePattern: "^_",
					caughtErrors: "all",
					caughtErrorsIgnorePattern: "^_",
					destructuredArrayIgnorePattern: "^_",
					varsIgnorePattern: "^_",
					ignoreRestSiblings: true,
				},
			],

			"unicorn/catch-error-name": ["error", { name: "cause" }],
			"unicorn/filename-case": ["error", { case: "kebabCase" }],
			"unicorn/prefer-node-protocol": "error",
		},
	},

	{
		files: ["*.{ts,js}"],
		rules: { "filenames/match-exported": "off" },
	},

	astro.configs.recommended,

	// `client-side-ts` extracts <script> tags from Astro components.
	{
		files: ["**/*.astro"],
		processor: astro.processors["client-side-ts"],
	},

	// disable type-checked rules in Astro components.
	// https://github.com/ota-meshi/eslint-plugin-astro/issues/447
	// @TODO: how to enable?
	{
		files: ["**/*.astro", "**/*.astro/*.ts"],
		extends: [tsEslint.configs.disableTypeChecked],
		languageOptions: { parserOptions: { projectService: false } },
	},

	{
		files: ["src/**/*.astro"],
		extends: [
			jsxA11y.flatConfigs.recommended,
			tailwindcss.configs["recommended-error"],
		],
		settings: {
			"better-tailwindcss": {
				cwd: import.meta.dirname,
				entryPoint: "src/app.css",
			},
		},
		rules: {
			"better-tailwindcss/enforce-consistent-line-wrapping": "off",
			"better-tailwindcss/no-unknown-classes": [
				"error",
				{ detectComponentClasses: true },
			],
		},
	},
);
