import tailwindcss from "eslint-plugin-better-tailwindcss";
import { defineConfig } from "oxlint";

export default defineConfig({
	options: {
		typeAware: true,
		typeCheck: true,
		maxWarnings: 0,
		reportUnusedDisableDirectives: "error",
	},
	ignorePatterns: ["**/dist/*", "**/reports/*", "*.lock"],
	plugins: ["oxc", "eslint", "typescript", "import", "promise", "unicorn"],
	categories: {
		correctness: "error",
		suspicious: "error",
		pedantic: "error",
		restriction: "error",
		perf: "error",
		style: "error",
		nursery: "error",
	},
	env: { node: true },
	settings: {
		"better-tailwindcss": {
			cwd: import.meta.dirname,
			entryPoint: "src/app.css",
		},
	},
	rules: {
		"oxc/no-async-await": "off",
		"oxc/no-optional-chaining": "off",
		"oxc/no-rest-spread-properties": "off",

		"eslint/arrow-body-style": "off",
		"eslint/capitalized-comments": "off",
		"eslint/curly": ["error", "multi-line", "consistent"],
		"eslint/eqeqeq": "error",
		"eslint/id-length": "off",
		"eslint/func-style": [
			"error",
			"declaration",
			{ allowTypeAnnotation: true },
		],
		"eslint/max-classes-per-file": "off",
		"eslint/max-lines-per-function": [
			"error",
			{ skipBlankLines: true, skipComments: true },
		],
		"eslint/new-cap": "off",
		"eslint/no-console": "off",
		"eslint/no-continue": "off",
		"eslint/no-duplicate-imports": [
			"error",
			{ allowSeparateTypeImports: true },
		],
		"eslint/no-implicit-coercion": ["error", { allow: ["!!"] }],
		"eslint/no-inline-comments": ["error", { ignorePattern: "@type" }],
		"eslint/no-magic-numbers": "off",
		"eslint/no-plusplus": ["error", { allowForLoopAfterthoughts: true }],
		"eslint/no-ternary": "off",
		"eslint/no-undefined": "off",
		"eslint/no-unused-vars": [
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
		"eslint/no-void": ["error", { allowAsStatement: true }],
		"eslint/no-warning-comments": ["error", { terms: ["fixme", "revert"] }],
		"eslint/one-var": ["error", "never"],
		"eslint/prefer-destructuring": "off",
		"eslint/sort-imports": "off",
		"eslint/sort-keys": "off",

		"typescript/consistent-type-imports": [
			"error",
			{ fixStyle: "separate-type-imports", prefer: "type-imports" },
		],
		"typescript/explicit-function-return-type": "off",
		"typescript/explicit-module-boundary-types": "off",
		"typescript/no-non-null-assertion": "error",
		"typescript/prefer-readonly-parameter-types": "off",
		"typescript/promise-function-async": "off",
		"typescript/restrict-template-expressions": [
			"error",
			{ allowNumber: true },
		],
		"typescript/strict-boolean-expressions": "off",
		"typescript/switch-exhaustiveness-check": [
			"error",
			{
				allowDefaultCaseForExhaustiveSwitch: true,
				considerDefaultExhaustiveForUnions: true,
				requireDefaultForNonUnion: true,
			},
		],

		"import/extensions": "off",
		"import/max-dependencies": "off",
		"import/no-default-export": "error",
		"import/no-named-export": "off",
		"import/no-nodejs-modules": "off",
		"import/no-unassigned-import": ["error", { allow: ["**/*.css"] }],
		"import/prefer-default-export": "off",

		"unicorn/catch-error-name": ["error", { name: "cause" }],
		"unicorn/max-nested-calls": "off",
		"unicorn/no-array-reduce": "off",
	},
	overrides: [
		{
			files: ["**/*.d.ts"],
			rules: { "import/unambiguous": "off" },
		},

		{
			files: ["*.config.{js,ts}"],
			rules: {
				"import/no-default-export": "off",
				"import/no-anonymous-default-export": "off",
			},
		},

		{
			files: ["src/**/*"],
			env: { browser: true, node: false },
			rules: { "import/no-nodejs-modules": "error" },
		},

		{
			files: ["src/**/*.astro"],
			globals: { Astro: "readonly" },
			jsPlugins: ["eslint-plugin-better-tailwindcss"],
			rules: {
				"import/exports-last": "off",
				"import/no-relative-parent-imports": "off",
				"import/unambiguous": "off",

				...tailwindcss.configs["recommended-error"].rules,
				"better-tailwindcss/enforce-consistent-line-wrapping": "off",
				"better-tailwindcss/enforce-logical-properties": "error",
			},
		},
	],
});
