import { ConfigObject } from "@eslint/core";
import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import jsdoc from "eslint-plugin-jsdoc";
import globals from "globals";

const controlFlowStatements = ["do", "for", "if", "switch", "try", "while"];

export default {
	files: [
		"**/*.js",
		"**/*.ts"
	],
	plugins: {
		"@stylistic": stylistic,
		"@stylistic-jsdoc": stylistic,
		js,
		jsdoc
	},
	settings: {
		jsdoc: {
			maxLines: 2
		}
	},
	languageOptions: {
		globals: {
			...globals.browser,
			...globals.jquery,
			...globals.node
		}
	},
	extends: [
		"js/recommended"
	],
	rules: {
		"camelcase": "off",
		"consistent-return": "error",
		"curly": "warn",
		"dot-notation": "warn",
		"eqeqeq": "error",
		"new-cap": "error",
		"no-array-constructor": "error",
		"no-alert": "warn",
		"no-caller": "error",
		"no-console": "off",
		"no-constant-condition": "warn",
		"no-debugger": "warn",
		"no-else-return": "warn",
		"no-empty": "warn",
		"no-extend-native": "error",
		"no-extra-bind": "error",
		"no-iterator": "error",
		"no-labels": "error",
		"no-lone-blocks": "warn",
		"no-loop-func": "warn",
		"no-new": "error",
		"no-new-func": "error",
		"no-object-constructor": "error",
		"no-new-wrappers": "error",
		"no-undef-init": "warn",
		"no-underscore-dangle": ["warn", {
			"allowAfterThis": true
		}],
		"no-unused-vars": ["warn", {
			"vars": "all",
			"args": "none",
			"caughtErrors": "none"
		}],
		"no-useless-assignment": "warn",
		"no-var": "error",
		"prefer-const": "warn",
		"yoda": ["warn", "never"],
		"@stylistic/block-spacing": ["warn", "always"],
		"@stylistic/brace-style": ["warn", "1tbs", {
			"allowSingleLine": true
		}],
		"@stylistic/comma-dangle": ["warn", "never"],
		"@stylistic/comma-spacing": "warn",
		"@stylistic/comma-style": ["warn", "last"],
		"@stylistic/computed-property-spacing": ["warn", "never"],
		"@stylistic/eol-last": ["warn", "always"],
		"@stylistic/function-call-spacing": ["warn", "never"],
		"@stylistic/indent": ["warn", "tab", {
			"SwitchCase": 1
		}],
		"@stylistic/indent-binary-ops": ["warn", "tab"],
		"@stylistic/key-spacing": "warn",
		"@stylistic/keyword-spacing": ["warn", {
			"overrides": {
				"if": { "after": false },
				"for": { "after": false },
				"switch": { "after": false },
				"while": { "after": false }
			}
		}],
		"@stylistic/lines-between-class-members": ["warn", "always", {
			"exceptAfterSingleLine": true
		}],
		"@stylistic/lines-around-comment": ["warn", {
			"beforeBlockComment": true,
			"beforeLineComment": false
		}],
		"@stylistic-jsdoc/lines-around-comment": ["warn", {
			"beforeBlockComment": false,
			"afterBlockComment": true,
			"ignorePattern": "^(?!\\*\\s)"
		}],
		"@stylistic/list-style": ["warn", {
			"overrides": {
				"()": "off",
				"<>": "off",
				"[]": { "empty": "never" },
				"ArrayExpression": "off"
			}
		}],
		"@stylistic/max-len": ["warn", {
			"code": 120,
			"tabWidth": 2,
			"ignoreComments": true
		}],
		"@stylistic/member-delimiter-style": ["error"],
		"@stylistic/new-parens": "error",
		"@stylistic/no-extra-semi": "warn",
		"@stylistic/no-mixed-spaces-and-tabs": "warn",
		"@stylistic/no-multiple-empty-lines": ["warn", {
			"max": 1
		}],
		"@stylistic/no-multi-spaces": "warn",
		"@stylistic/no-trailing-spaces": "warn",
		"@stylistic/no-whitespace-before-property": "warn",
		"@stylistic/padded-blocks": ["warn", "always", {
			"allowSingleLineBlocks": true
		}],
		"@stylistic/padding-line-between-statements": [
			"warn",
			{ "blankLine": "always", "prev": "*", "next": controlFlowStatements },
			{ "blankLine": "always", "prev": controlFlowStatements, "next": "*" }
		],
		"@stylistic/quotes": ["warn", "double"],
		"@stylistic/semi": ["error", "always"],
		"@stylistic/semi-spacing": "warn",
		"@stylistic/space-before-blocks": ["warn", "always"],
		"@stylistic/space-before-function-paren": ["warn", "never"],
		"@stylistic/space-in-parens": ["warn", "never"],
		"@stylistic/space-infix-ops": "warn",
		"@stylistic/space-unary-ops": "warn",
		"@stylistic/spaced-comment": ["warn", "always", {
			"block": { "balanced": true }
		}],
		"@stylistic/type-generic-spacing": "warn",
		"@stylistic/wrap-iife": "warn",
		"jsdoc/check-alignment": "warn",
		"jsdoc/multiline-blocks": ["warn", {
			noSingleLineBlocks: true,
			singleLineTags: []
		}],
		"jsdoc/require-jsdoc": "off",
		"jsdoc/tag-lines": ["warn", "any", {
			"startLines": 1
		}]
	}
} as ConfigObject;
