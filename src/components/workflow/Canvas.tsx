import { useRef, useCallback, useState, useEffect } from 'react';
import type { WorkflowNode, Connection, NodeCategory } from '../../types/workflow';
import { CanvasNode } from './CanvasNode';
import { ConnectionLines } from './ConnectionLines';
import { Minus, Plus, Maximize2 } from 'lucide-react';


interface CanvasProps {
  nodes: WorkflowNode[];
  connections: Connection[];
  selectedNodeId: string | null;
  onNodeSelect: (id: string | null) => void;
  onNodeMove: (id: string, position: { x: number; y: number }) => void;
  onNodeDrop: (type: string, category: NodeCategory, name: string, position: { x: number; y: number }) => void;
  onConnectionStart: (nodeId: string) => void;
  onConnectionEnd: (nodeId: string) => void;
  onNodeDelete: (id: string) => void;
  connectingFrom: string | null;
}

export function Canvas({
  nodes,
  connections,
  selectedNodeId,
  onNodeSelect,
  onNodeMove,
  onNodeDrop,
  onConnectionStart,
  onConnectionEnd,
  onNodeDelete,
  connectingFrom,
}: CanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const type = e.dataTransfer.getData('nodeType');
    const category = e.dataTransfer.getData('nodeCategory') as NodeCategory;
    const name = e.dataTransfer.getData('nodeName');

    if (!type || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - pan.x) / zoom;
    const y = (e.clientY - rect.top - pan.y) / zoom;

    onNodeDrop(type, category, name, { x: x - 90, y: y - 40 });
  }, [pan, zoom, onNodeDrop]);

  const handleCanvasMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.target === canvasRef.current || (e.target as HTMLElement).classList.contains('canvas-inner')) {
      if (e.button === 0) {
        onNodeSelect(null);
      }
      if (e.button === 1 || (e.button === 0 && e.altKey)) {
        setIsPanning(true);
        setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
      }
    }
  }, [pan, onNodeSelect]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (isPanning) {
      setPan({ x: e.clientX - panStart.x, y: e.clientY - panStart.y });
    }
    if (canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      setMousePos({
        x: (e.clientX - rect.left - pan.x) / zoom,
        y: (e.clientY - rect.top - pan.y) / zoom,
      });
    }
  }, [isPanning, panStart, pan, zoom]);

  const handleMouseUp = useCallback(() => {
    setIsPanning(false);
  }, []);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = e.deltaY > 0 ? 0.9 : 1.1;
      setZoom(z => Math.min(Math.max(z * delta, 0.25), 2));
    }
  }, []);

  const handleZoomIn = () => setZoom(z => Math.min(z * 1.2, 2));
  const handleZoomOut = () => setZoom(z => Math.max(z * 0.8, 0.25));
  const handleZoomReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedNodeId && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
          onNodeDelete(selectedNodeId);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedNodeId, onNodeDelete]);

  return (
    <div
      ref={canvasRef}
      className="n8n-canvas flex-1 relative"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onMouseDown={handleCanvasMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
      style={{ cursor: isPanning ? 'grabbing' : 'default' }}
    >
      <div
        className="canvas-inner absolute inset-0"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: '0 0',
        }}
      >
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ overflow: 'visible' }}>
          <ConnectionLines
            nodes={nodes}
            connections={connections}
            connectingFrom={connectingFrom}
            mousePos={mousePos}
          />
        </svg>

        {nodes.map(node => (
          <CanvasNode
            key={node.id}
            node={node}
            isSelected={node.id === selectedNodeId}
            onSelect={() => onNodeSelect(node.id)}
            onMove={(pos) => onNodeMove(node.id, pos)}
            onConnectionStart={() => onConnectionStart(node.id)}
            onConnectionEnd={() => onConnectionEnd(node.id)}
            isConnecting={!!connectingFrom}
          />
        ))}
      </div>

      {nodes.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-text">Drag nodes from the sidebar to get started</div>
          <div className="empty-state-hint">Or double-click to add a node</div>
        </div>
      )}

      <div className="zoom-controls">
        <button className="btn btn-ghost btn-icon" onClick={handleZoomOut}>
          <Minus size={16} />
        </button>
        <span className="text-sm text-muted-foreground px-2 min-w-[3rem] text-center">
          {Math.round(zoom * 100)}%
        </span>
        <button className="btn btn-ghost btn-icon" onClick={handleZoomIn}>
          <Plus size={16} />
        </button>
        <button className="btn btn-ghost btn-icon" onClick={handleZoomReset}>
          <Maximize2 size={16} />
        </button>
      </div>
    </div>
  );
}
