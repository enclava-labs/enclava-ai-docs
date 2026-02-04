import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docs: [
    'overview',
    {
      type: 'category',
      label: 'Getting Started',
      items: [
        'getting-started/index',
        'getting-started/installation',
        'getting-started/first-steps',
        'getting-started/architecture',
      ],
    },
    {
      type: 'category',
      label: 'OpenAI API',
      items: [
        'openai-api/index',
        'openai-api/chat-completions',
        'openai-api/embeddings',
        'openai-api/models',
        {
          type: 'category',
          label: 'Integrations',
          items: [
            'openai-api/integrations/curl',
            'openai-api/integrations/python',
            'openai-api/integrations/javascript',
            'openai-api/integrations/langchain',
            'openai-api/integrations/llamaindex',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'RAG',
      items: [
        'rag/index',
        'rag/collections',
        'rag/uploading',
        'rag/searching',
        'rag/managing',
        {
          type: 'category',
          label: 'Examples',
          items: [
            'rag/examples/upload',
            'rag/examples/bulk-upload',
            'rag/examples/search',
            'rag/examples/rag-chat',
            'rag/examples/managing',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Chatbots',
      items: [
        'chatbots/index',
        'chatbots/creating-chatbots',
        'chatbots/chatting',
        'chatbots/managing',
        {
          type: 'category',
          label: 'Examples',
          items: [
            'chatbots/examples/python',
            'chatbots/examples/javascript',
            'chatbots/examples/streaming',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Agents',
      items: [
        'agents/index',
        'agents/creating-agents',
        'agents/tool-calling',
        'agents/tools',
        'agents/chatting',
        'agents/managing',
        {
          type: 'category',
          label: 'Examples',
          items: [
            'agents/examples/rag-web-search',
            'agents/examples/code-execution',
            'agents/examples/multi-step',
            'agents/examples/direct-tools',
            'agents/examples/javascript',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Tools',
      items: [
        'tools/index',
        'tools/builtin-tools',
        'tools/rag-search',
        'tools/web-search',
        'tools/code-execution',
        {
          type: 'category',
          label: 'MCP Servers',
          items: [
            'tools/mcp/index',
            'tools/mcp/setup',
            'tools/mcp/creating',
            'tools/mcp/examples',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Extract',
      items: [
        'extract/index',
        'extract/templates',
        'extract/processing',
        {
          type: 'category',
          label: 'Examples',
          items: [
            'extract/examples/python',
            'extract/examples/javascript',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Prompt Templates',
      items: [
        'prompt-templates/index',
        'prompt-templates/creating',
        'prompt-templates/using',
      ],
    },
    {
      type: 'category',
      label: 'Authentication',
      items: [
        'authentication/index',
        'authentication/api-keys',
        'authentication/permissions',
        'authentication/management',
      ],
    },
    {
      type: 'category',
      label: 'Confidential Computing',
      items: [
        'confidential-computing/how-it-works',
        'confidential-computing/business-value',
        'confidential-computing/confidential-inference',
        {
          type: 'category',
          label: 'NVIDIA Enclaves',
          items: [
            'confidential-computing/nvidia-enclaves/overview',
            'confidential-computing/nvidia-enclaves/threat-model',
          ],
        },
      ],
    },
    'deployment',
    'api-reference',
    'inference-providers',
  ],
};

export default sidebars;
