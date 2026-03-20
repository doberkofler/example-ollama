const main = async () => {
	const response = await fetch('http://localhost:11434/api/generate', {
		method: 'POST',
		headers: {'Content-Type': 'application/json'},
		body: JSON.stringify({
			model: 'moondream',
			prompt: 'Why is the sky blue?',
			keep_alive: '10m',
		}),
	});
	const data = await response.json();
	console.log(data.response);
};

void main();
