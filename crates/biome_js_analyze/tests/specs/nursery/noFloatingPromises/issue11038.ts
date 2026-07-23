/* should not generate diagnostics */

declare function maybeAsync(x: string): Response | Promise<Response>;

async function wrapperInferred(x: string) {
	return maybeAsync(x);
}

async function wrapperAnnotated(x: string): Promise<Response> {
	return maybeAsync(x);
}

async function demo() {
	await wrapperInferred("a");
	await wrapperAnnotated("b");
	const r = await wrapperInferred("c");
	return r;
}

void demo();