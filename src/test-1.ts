import {z} from 'zod';

const GenerateResponseSchema = z.object({
	response: z.string(),
});

const main = async (): Promise<void> => {
	const response = await fetch('http://localhost:11434/api/generate', {
		method: 'POST',
		headers: {'Content-Type': 'application/json'},
		body: JSON.stringify({
			model: 'moondream',
			prompt: 'Why is the sky blue?',
			keep_alive: '10m',
		}),
	});

	if (!response.ok) {
		throw new Error(`Ollama request failed: ${response.status} ${response.statusText}`);
	}

	const payload: unknown = await response.json();
	const data = GenerateResponseSchema.parse(payload);
	process.stdout.write(`${data.response}\n`);
};

await main();
