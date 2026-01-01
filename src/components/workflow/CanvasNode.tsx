import { useRef, useState, useCallback } from 'react';
import type { WorkflowNode } from '../../types/workflow';
import { NodeIcon } from './NodeIcon';

interface CanvasNodeProps {
  node: WorkflowNode;
  isSelected: boolean;
  onSelect: () => void;
  onMove: (position: { x: number; y: number }) => void;
  onConnectionStart: () => void;
  onConnectionEnd: () => void;
  isConnecting: boolean;
}

export function CanvasNode({
  node,
  isSelected,
  onSelect,
  onMove,
  onConnectionStart,
  onConnectionEnd,
  isConnecting,
}: CanvasNodeProps) {
  const nodeRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    onSelect();

    const rect = nodeRef.current?.getBoundingClientRect();
    if (!rect) return;

    setDragOffset({
      x: e.clientX - node.position.x,
      y: e.clientY - node.position.y,
    });
    setIsDragging(true);

    const handleMouseMove = (e: MouseEvent) => {
      onMove({
        x: e.clientX - dragOffset.x,
        y: e.clientY - dragOffset.y,
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  }, [node.position, onMove, onSelect, dragOffset]);

  const handleOutputMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    onConnectionStart();
  };

  const handleInputMouseUp = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isConnecting) {
      onConnectionEnd();
    }
  };

  return (
    <div
      ref={nodeRef}
      className={`workflow-node ${isSelected ? 'selected' : ''} ${isDragging ? 'dragging' : ''}`}
      style={{
        left: node.position.x,
        top: node.position.y,
      }}
      onMouseDown={handleMouseDown}
    >
      {node.category !== 'trigger' && (
        <div
          className="connection-handle input"
          onMouseUp={handleInputMouseUp}
        />
      )}

      <div className="node-header">
        <div className={`node-header-icon ${node.category}`}>
          <NodeIcon type={node.type} size={14} />
        </div>
        <span className="node-title">{node.name}</span>
      </div>

      <div className="node-body">
        <div className="node-label">{node.label || 'Click to configure'}</div>
      </div>

      {node.category !== 'output' && (
        <div
          className="connection-handle output"
          onMouseDown={handleOutputMouseDown}
        />
      )}
    </div>
  );
}
