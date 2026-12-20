const btn = document.getElementById("btn")!;
let count = 0;
export interface Foo {

	/**
	 * Baz.
	 */

	bar: number;

}

/* block comment */
const o = { value: undefined as HTMLElement | undefined };
// comment between statements
const foo = <T>(arg: T) => o.value !== undefined ? 1 : 0;

/**
 * doc comment
 *
 * @param timestamp - a timestamp
 * @param test - test
 */

function render(timestamp: number, test?: unknown): void {

	btn.innerText = `Count: ${count}`;

}

btn.addEventListener("click", () => {

	// Count from 1 to 10.
	if(count < 10) {

		count += 1;
		render(performance.now());

	}

	void foo(0);

	const flag = true;

	if(flag && count === 0 &&
		btn !== undefined) {

		/* test */

	}

	try {

		console.log("trying");

	} catch {

		console.log("catching");

	}

});

export default undefined;
