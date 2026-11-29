import { createChat } from 'https://cdn.jsdelivr.net/npm/@n8n/chat@1.46.5/dist/chat.bundle.es.js';

createChat({
  webhookUrl: 'https://agenticflows.tokencraze.org/webhook/6db20f91-ba13-44d4-baa0-4ed124b77fa6/chat',
  mode: 'window',
  loadPreviousSession: false,
  initialMessages: [
    'Hello. What would you like to know about the JS-SEZ?',
    'Ask me about zones, incentives or staff passes.'
  ],
  metadata: {
    responseGuidance: 'Answer JS-SEZ questions only from the SMF JS-SEZ Playbook and name the relevant page.'
  },
  i18n: {
    en: {
      title: 'JS-SEZ advisor',
      subtitle: 'Answers based on the SMF JS-SEZ Playbook.',
      inputPlaceholder: 'Type your question...'
    }
  }
});

