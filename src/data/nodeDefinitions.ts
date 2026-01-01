import type { NodeDefinition } from '../types/workflow';

export const nodeDefinitions: NodeDefinition[] = [
  { type: 'schedule', name: 'Schedule Trigger', category: 'trigger', description: 'Triggers workflow on a schedule' },
  { type: 'webhook', name: 'Webhook', category: 'trigger', description: 'Triggers workflow via HTTP webhook' },
  { type: 'manual', name: 'Manual Trigger', category: 'trigger', description: 'Triggers workflow manually' },
  
  { type: 'http', name: 'HTTP Request', category: 'action', description: 'Make HTTP requests' },
  { type: 'email', name: 'Send Email', category: 'action', description: 'Send emails via SMTP' },
  { type: 'slack', name: 'Slack', category: 'action', description: 'Send Slack messages' },
  { type: 'telegram', name: 'Telegram', category: 'action', description: 'Send Telegram messages' },
  { type: 'whatsapp', name: 'WhatsApp', category: 'action', description: 'Send WhatsApp messages' },
  
  { type: 'code', name: 'Code', category: 'transform', description: 'Run custom JavaScript code' },
  { type: 'set', name: 'Set', category: 'transform', description: 'Set values' },
  { type: 'function', name: 'Function', category: 'transform', description: 'Transform data with functions' },
  { type: 'ai', name: 'AI / Gemini', category: 'transform', description: 'Process with AI' },
  
  { type: 'if', name: 'IF', category: 'logic', description: 'Conditional branching' },
  { type: 'switch', name: 'Switch', category: 'logic', description: 'Multiple condition branching' },
  { type: 'merge', name: 'Merge', category: 'logic', description: 'Merge multiple inputs' },
  { type: 'loop', name: 'Loop', category: 'logic', description: 'Loop over items' },
  
  { type: 'respond', name: 'Respond', category: 'output', description: 'Send response' },
  { type: 'noOp', name: 'No Operation', category: 'output', description: 'Do nothing (end node)' },
];

export function getNodeDefinition(type: string): NodeDefinition | undefined {
  return nodeDefinitions.find(n => n.type === type);
}
