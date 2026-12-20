import { ConfigObject } from "@eslint/core";
import ts from "typescript-eslint";
import paddedInterfaceBlocks from "./rules/padded-interface-blocks.js";

export default {
	files: [
		"**/*.ts"
	],
	plugins: {
		"@typescript-eslint": ts.plugin,
		"@aether": {
			meta: { name: "eslint-config-aether" },
			rules: { "padded-interface-blocks": paddedInterfaceBlocks }
		}
	},
	languageOptions: {
		parser: ts.parser,
		parserOptions: {
			projectService: true
		}
	},
	extends: [
		"@typescript-eslint/recommended-type-checked",
		"@typescript-eslint/stylistic-type-checked"
	],
	rules: {
		"no-undef": "off",
		"no-underscore-dangle": "off",
		"no-unused-vars": "off",
		"prefer-const": "warn",
		"@aether/padded-interface-blocks": "warn",
		"@typescript-eslint/class-literal-property-style": "warn",
		"@typescript-eslint/dot-notation": "warn",
		"@typescript-eslint/naming-convention": [
			"warn",
			{
				"selector": "default",
				"format": ["camelCase"]
			},
			{
				"selector": ["import"],
				"format": ["camelCase", "PascalCase"]
			},
			{
				"selector": "typeLike",
				"format": ["PascalCase"]
			},
			{
				"selector": ["variable", "accessor"],
				"format": ["camelCase", "PascalCase", "UPPER_CASE"]
			},
			{
				"selector": ["parameter", "property"],
				"format": ["camelCase"],
				"leadingUnderscore": "allow"
			},
			{
				"selector": "classProperty",
				"modifiers": ["static", "readonly"],
				"format": ["camelCase", "PascalCase", "UPPER_CASE"],
				"leadingUnderscore": "forbid"
			},
			{
				"selector": "enumMember",
				"format": ["UPPER_CASE"]
			},
			{
				"selector": ["objectLiteralProperty", "objectLiteralMethod"],
				"format": null
			}
		],
		"@typescript-eslint/no-empty-function": "off",
		"@typescript-eslint/no-floating-promises": ["error", {
			"allowForKnownSafeCalls": [
				{
					"from": "package",
					"package": "node:test",
					"name": ["suite", "test"]
				}
			]
		}],
		"@typescript-eslint/no-unnecessary-type-assertion": "warn",
		"@typescript-eslint/no-unused-vars": ["warn", {
			"vars": "all",
			"args": "none",
			"caughtErrors": "none"
		}],
		"@typescript-eslint/prefer-for-of": "off",
		"@typescript-eslint/prefer-nullish-coalescing": "warn",
		"@typescript-eslint/prefer-optional-chain": "off",
		"@typescript-eslint/strict-boolean-expressions": ["error", {
			"allowNullableObject": false
		}]
	}
} as ConfigObject;
