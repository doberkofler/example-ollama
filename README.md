# example-ollama

Examples using Ollama local LLM capabilities from TypeScript together with custom model configurations.

## Prerequisites

- Node.js 26 or newer
- pnpm
- Ollama running locally

## TypeScript examples

```bash
pnpm install
pnpm run start:test-1
pnpm run start:test-2
```

## Verify

```bash
pnpm run verify
```

## Custom models

The `build_models/build.sh` script pulls the required base models and creates the configured variants:

```bash
cd build_models
./build.sh
```

The `prepare_container.sh` script starts an Ollama container with Docker.

## License

[MIT](LICENSE)
