import { X, Trash2 } from 'lucide-react';
import type { WorkflowNode } from '../../types/workflow';
import { NodeIcon } from './NodeIcon';

interface NodePanelProps {
  node: WorkflowNode;
  onClose: () => void;
  onUpdate: (updates: Partial<WorkflowNode>) => void;
  onDelete: () => void;
}

export function NodePanel({ node, onClose, onUpdate, onDelete }: NodePanelProps) {
  return (
    <div className="n8n-panel flex flex-col h-full">
      <div className="panel-header">
        <div className="flex items-center gap-2">
          <div className={`node-header-icon ${node.category}`}>
            <NodeIcon type={node.type} size={14} />
          </div>
          <span className="panel-title">{node.name}</span>
        </div>
        <button className="panel-close" onClick={onClose}>
          <X size={16} />
        </button>
      </div>

      <div className="panel-content flex-1 overflow-y-auto">
        <div className="panel-field">
          <label className="panel-label">Label</label>
          <input
            type="text"
            className="panel-input"
            value={node.label}
            onChange={(e) => onUpdate({ label: e.target.value })}
            placeholder="Enter a label..."
          />
        </div>

        <div className="panel-field">
          <label className="panel-label">Node Type</label>
          <div className="text-sm text-muted-foreground">{node.type}</div>
        </div>

        <div className="panel-field">
          <label className="panel-label">Category</label>
          <div className="text-sm text-muted-foreground capitalize">{node.category}</div>
        </div>

        {node.type === 'http' && (
          <>
            <div className="panel-field">
              <label className="panel-label">URL</label>
              <input
                type="text"
                className="panel-input"
                value={node.data.url || ''}
                onChange={(e) => onUpdate({ data: { ...node.data, url: e.target.value } })}
                placeholder="https://api.example.com"
              />
            </div>
            <div className="panel-field">
              <label className="panel-label">Method</label>
              <select
                className="panel-input"
                value={node.data.method || 'GET'}
                onChange={(e) => onUpdate({ data: { ...node.data, method: e.target.value } })}
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
              </select>
            </div>
          </>
        )}

        {node.type === 'code' && (
          <div className="panel-field">
            <label className="panel-label">JavaScript Code</label>
            <textarea
              className="panel-textarea font-mono text-xs"
              value={node.data.code || ''}
              onChange={(e) => onUpdate({ data: { ...node.data, code: e.target.value } })}
              placeholder="// Your code here&#10;return items;"
              rows={8}
            />
          </div>
        )}

        {node.type === 'schedule' && (
          <div className="panel-field">
            <label className="panel-label">Cron Expression</label>
            <input
              type="text"
              className="panel-input font-mono"
              value={node.data.cron || ''}
              onChange={(e) => onUpdate({ data: { ...node.data, cron: e.target.value } })}
              placeholder="0 * * * *"
            />
            <div className="text-xs text-muted-foreground mt-1">e.g., "0 * * * *" for every hour</div>
          </div>
        )}

        {(node.type === 'slack' || node.type === 'telegram' || node.type === 'whatsapp') && (
          <div className="panel-field">
            <label className="panel-label">Message</label>
            <textarea
              className="panel-textarea"
              value={node.data.message || ''}
              onChange={(e) => onUpdate({ data: { ...node.data, message: e.target.value } })}
              placeholder="Enter your message..."
              rows={4}
            />
          </div>
        )}

        {node.type === 'ai' && (
          <div className="panel-field">
            <label className="panel-label">Prompt</label>
            <textarea
              className="panel-textarea"
              value={node.data.prompt || ''}
              onChange={(e) => onUpdate({ data: { ...node.data, prompt: e.target.value } })}
              placeholder="Enter your AI prompt..."
              rows={6}
            />
          </div>
        )}

        {node.type === 'if' && (
          <>
            <div className="panel-field">
              <label className="panel-label">Condition</label>
              <input
                type="text"
                className="panel-input"
                value={node.data.condition || ''}
                onChange={(e) => onUpdate({ data: { ...node.data, condition: e.target.value } })}
                placeholder="item.status === 'active'"
              />
            </div>
          </>
        )}

        {node.type === 'email' && (
          <>
            <div className="panel-field">
              <label className="panel-label">To</label>
              <input
                type="email"
                className="panel-input"
                value={node.data.to || ''}
                onChange={(e) => onUpdate({ data: { ...node.data, to: e.target.value } })}
                placeholder="recipient@example.com"
              />
            </div>
            <div className="panel-field">
              <label className="panel-label">Subject</label>
              <input
                type="text"
                className="panel-input"
                value={node.data.subject || ''}
                onChange={(e) => onUpdate({ data: { ...node.data, subject: e.target.value } })}
                placeholder="Email subject"
              />
            </div>
            <div className="panel-field">
              <label className="panel-label">Body</label>
              <textarea
                className="panel-textarea"
                value={node.data.body || ''}
                onChange={(e) => onUpdate({ data: { ...node.data, body: e.target.value } })}
                placeholder="Email body..."
                rows={4}
              />
            </div>
          </>
        )}
      </div>

      <div className="p-4 border-t border-border">
        <button
          className="btn btn-ghost w-full text-destructive hover:bg-destructive/10"
          onClick={onDelete}
        >
          <Trash2 size={16} />
          Delete Node
        </button>
      </div>
    </div>
  );
}
