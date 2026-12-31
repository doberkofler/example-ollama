#!/bin/sh

ollama pull gemma4:12b
ollama create gemma4:12b-ctx128k -f Modelfile.gemma4:12b-ctx128k

ollama pull gemma4:26b-a4b-it-q8_0
ollama create gemma4:26b-a4b-it-q8_0-ctx128k -f Modelfile.gemma4:26b-a4b-it-q8_0-ctx128k

ollama pull qwen3.6:35b-a3b-q8_0
ollama create qwen3.6:35b-a3b-q8_0-ctx128k -f Modelfile.qwen3.6:35b-a3b-q8_0-ctx128k
