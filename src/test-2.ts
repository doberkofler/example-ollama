import ollama from 'ollama';

const main = async (): Promise<void> => {
	const response = await ollama.chat({
		model: 'moondream',
		messages: [
			{
				role: 'user',
				content: `Create an embedding for: LAS_MOD_EmailDispatcher_SQL.loadEmail: Error while retrieving email: host="imap.gmail.com" username="qualiant.job.demo.in@gmail.com" error="Java exception when trying to connect with host 'imap.gmail.com and username 'qualiant.job.demo.in@gmail.com': Couldn't connect to host, port: imap.gmail.com, 993; timeout -1"`,
			},
		],
	});
	process.stdout.write(`${response.message.content}\n`);
};

await main();
