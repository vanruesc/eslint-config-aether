const btn = document.getElementById("btn");
let count = 0;

/* block comment */
const o = { value: undefined };
// comment between statements
const foo = (arg) => o.value ? 1 : 0;

/**
 * doc comment
 *
 * @param {number} timestamp - a timestamp
 * @param {unknown} test - test
 */

function render(timestamp, test) {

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

export const arr = new Float32Array([
	0.0, -0.25, 0.25
]);

export default undefined;
