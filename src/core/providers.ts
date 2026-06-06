import { AIProvider } from '../types';

export const BUILTIN_PROVIDERS: AIProvider[] = [
  {
    name: 'Claude Code',
    alias: 'claude',
    command: 'claude',
    description: 'Anthropic Claude Code - 智能编码助手',
    configPath: '~/.claude/settings.json',
    apiKeyEnv: 'ANTHROPIC_API_KEY',
    supportedModels: ['claude-sonnet-4', 'claude-opus-4', 'claude-haiku-3'],
    defaultModel: 'claude-sonnet-4',
    costPer1KTokens: 0.008,
    website: 'https://claude.ai',
    installCommand: 'npm install -g @anthropic-ai/claude-code'
  },
  {
    name: 'Gemini CLI',
    alias: 'gemini',
    command: 'gemini',
    description: 'Google Gemini CLI - 多模态AI助手',
    configPath: '~/.gemini/config.json',
    apiKeyEnv: 'GEMINI_API_KEY',
    supportedModels: ['gemini-2.5-pro', 'gemini-2.5-flash', 'gemini-2.0'],
    defaultModel: 'gemini-2.5-pro',
    costPer1KTokens: 0.005,
    website: 'https://gemini.google.com',
    installCommand: 'npm install -g @google/gemini-cli'
  },
  {
    name: 'OpenAI Codex',
    alias: 'codex',
    command: 'codex',
    description: 'OpenAI Codex CLI - 代码生成专家',
    configPath: '~/.openai/config.json',
    apiKeyEnv: 'OPENAI_API_KEY',
    supportedModels: ['codex-latest', 'gpt-4o', 'gpt-4o-mini'],
    defaultModel: 'codex-latest',
    costPer1KTokens: 0.015,
    website: 'https://openai.com/codex',
    installCommand: 'npm install -g @openai/codex'
  },
  {
    name: 'Aider',
    alias: 'aider',
    command: 'aider',
    description: 'Aider - AI结对编程工具',
    configPath: '~/.aider.conf.yml',
    apiKeyEnv: 'OPENAI_API_KEY',
    supportedModels: ['gpt-4o', 'claude-sonnet-4', 'deepseek-chat'],
    defaultModel: 'gpt-4o',
    costPer1KTokens: 0.01,
    website: 'https://aider.chat',
    installCommand: 'pip install aider-chat'
  },
  {
    name: 'Ollama',
    alias: 'ollama',
    command: 'ollama',
    description: 'Ollama - 本地大模型运行框架',
    configPath: '~/.ollama/config.json',
    apiKeyEnv: '',
    supportedModels: ['llama3.3', 'qwen2.5', 'deepseek-coder', 'mistral'],
    defaultModel: 'llama3.3',
    costPer1KTokens: 0,
    website: 'https://ollama.com',
    installCommand: 'curl -fsSL https://ollama.com/install.sh | sh'
  }
];
