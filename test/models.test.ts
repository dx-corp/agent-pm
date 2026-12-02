import { describe, expect, test } from "bun:test";
import { buildModels } from "../src/agent.ts";
import { DEFAULT_MODEL } from "../src/config.ts";

describe("DEFAULT_MODEL", () => {
	for (const [provider, id] of Object.entries(DEFAULT_MODEL)) {
		test(`${provider}/${id} resolves in the pi model registry`, () => {
			const p = provider as keyof typeof DEFAULT_MODEL;
			expect(buildModels(p).getModel(p, id)).toBeTruthy();
		});
	}
});
