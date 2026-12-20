import type { Rule, SourceCode } from "eslint";

type Token = NonNullable<ReturnType<SourceCode["getTokenAfter"]>>;

function isComment(token: Token): boolean {

	return token.type === "Block" || token.type === "Line";

}

const paddedInterfaceBlocks: Rule.RuleModule = {

	meta: {
		type: "layout",
		fixable: "whitespace",
		schema: [],
		messages: {
			missingPadding: "Expected a blank line inside the interface body."
		}
	},

	create(context) {

		const { sourceCode } = context;
		const lineBreak = /\r\n|[\n\r\u2028\u2029]/u.exec(sourceCode.text)?.[0] ?? "\n";

		function requireBlankLine(left: Token, right: Token): void {

			const rightLocation = sourceCode.getLoc(right).start;
			const lineGap = rightLocation.line - sourceCode.getLoc(left).end.line;

			if(lineGap < 2) {

				context.report({
					loc: rightLocation,
					messageId: "missingPadding",
					fix(fixer) {

						const movesLineDirective = lineGap === 0 && isComment(right) &&
							/^\s*eslint-disable-line\b/u.test(right.value);

						const separatesNextLineDirective = lineGap === 1 && isComment(left) &&
							/^\s*(?:eslint-disable-next-line|@ts-expect-error|@ts-ignore)\b/u.test(left.value);

						if(movesLineDirective || separatesNextLineDirective) {

							return null;

						}

						return fixer.insertTextAfter(left, lineBreak.repeat(2 - lineGap));

					}
				});

			}

		}

		return {
			TSInterfaceBody(node: Rule.Node) {

				const [openingBrace, firstMember] = sourceCode.getFirstTokens(node, 2);
				const closingBrace = sourceCode.getLastToken(node);

				if(closingBrace === null || firstMember === closingBrace ||
					openingBrace.loc.start.line === closingBrace.loc.end.line) {

					return;

				}

				const first = sourceCode.getTokenAfter(openingBrace, { includeComments: true });
				const last = sourceCode.getTokenBefore(closingBrace, { includeComments: true });

				if(first !== null && last !== null) {

					requireBlankLine(openingBrace, first);
					requireBlankLine(last, closingBrace);

				}

			}
		};

	}

};

export default paddedInterfaceBlocks;
