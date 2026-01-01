import { Undo2, Redo2, Save, Play, Workflow } from 'lucide-react';

interface HeaderProps {
  workflowName: string;
  onNameChange: (name: string) => void;
  onSave: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onExecute: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

export function Header({
  workflowName,
  onNameChange,
  onSave,
  onUndo,
  onRedo,
  onExecute,
  canUndo,
  canRedo,
}: HeaderProps) {
  return (
    <header className="n8n-header flex items-center justify-between px-4">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <Workflow size={18} className="text-primary" />
          </div>
          <input
            type="text"
            value={workflowName}
            onChange={(e) => onNameChange(e.target.value)}
            className="workflow-name-input text-white"
            placeholder="Untitled Workflow"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          className="btn btn-ghost text-gray-300"
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo"
        >
          <Undo2 size={18} />
        </button>
        <button
          className="btn btn-ghost text-gray-300"
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo"
        >
          <Redo2 size={18} />
        </button>

        <div className="toolbar-divider" />

        <button className="btn btn-secondary" onClick={onSave}>
          <Save size={16} />
          Save
        </button>

        <button className="btn btn-primary" onClick={onExecute}>
          <Play size={16} />
          Execute
        </button>
      </div>
    </header>
  );
}
