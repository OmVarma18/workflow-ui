import { useState, useCallback } from 'react';
import type { WorkflowNode, NodeCategory, Connection } from '../../types/workflow';
import { useWorkflowState } from '../../hooks/useWorkflowState';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { Canvas } from './Canvas';
import { NodePanel } from './NodePanel';

function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

export function WorkflowBuilder() {
  const { state, setState, undo, redo, canUndo, canRedo } = useWorkflowState();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [connectingFrom, setConnectingFrom] = useState<string | null>(null);

  const selectedNode = state.nodes.find(n => n.id === selectedNodeId);

  const handleNodeDrop = useCallback((
    type: string,
    category: NodeCategory,
    name: string,
    position: { x: number; y: number }
  ) => {
    const newNode: WorkflowNode = {
      id: generateId(),
      type,
      category,
      name,
      label: '',
      position,
      data: {},
    };
    setState(prev => ({
      ...prev,
      nodes: [...prev.nodes, newNode],
    }));
    setSelectedNodeId(newNode.id);
  }, [setState]);

  const handleNodeMove = useCallback((id: string, position: { x: number; y: number }) => {
    setState(prev => ({
      ...prev,
      nodes: prev.nodes.map(n => n.id === id ? { ...n, position } : n),
    }));
  }, [setState]);

  const handleNodeUpdate = useCallback((updates: Partial<WorkflowNode>) => {
    if (!selectedNodeId) return;
    setState(prev => ({
      ...prev,
      nodes: prev.nodes.map(n => n.id === selectedNodeId ? { ...n, ...updates } : n),
    }));
  }, [selectedNodeId, setState]);

  const handleNodeDelete = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      nodes: prev.nodes.filter(n => n.id !== id),
      connections: prev.connections.filter(c => c.sourceId !== id && c.targetId !== id),
    }));
    if (selectedNodeId === id) {
      setSelectedNodeId(null);
    }
  }, [selectedNodeId, setState]);

  const handleConnectionStart = useCallback((nodeId: string) => {
    setConnectingFrom(nodeId);
  }, []);

  const handleConnectionEnd = useCallback((nodeId: string) => {
    if (connectingFrom && connectingFrom !== nodeId) {
      const connectionExists = state.connections.some(
        c => c.sourceId === connectingFrom && c.targetId === nodeId
      );
      if (!connectionExists) {
        const newConnection: Connection = {
          id: generateId(),
          sourceId: connectingFrom,
          targetId: nodeId,
        };
        setState(prev => ({
          ...prev,
          connections: [...prev.connections, newConnection],
        }));
      }
    }
    setConnectingFrom(null);
  }, [connectingFrom, state.connections, setState]);

  const handleSave = useCallback(() => {
    console.log('Workflow saved:', JSON.stringify(state, null, 2));
    alert('Workflow saved! Check the console for JSON output.');
  }, [state]);

  const handleExecute = useCallback(() => {
    console.log('Executing workflow:', state);
    alert('Workflow execution started! (Check console for details)');
  }, [state]);

  const handleNameChange = useCallback((name: string) => {
    setState(prev => ({ ...prev, name }));
  }, [setState]);

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Header
        workflowName={state.name}
        onNameChange={handleNameChange}
        onSave={handleSave}
        onUndo={undo}
        onRedo={redo}
        onExecute={handleExecute}
        canUndo={canUndo}
        canRedo={canRedo}
      />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onDragStart={() => {}}
        />

        <Canvas
          nodes={state.nodes}
          connections={state.connections}
          selectedNodeId={selectedNodeId}
          onNodeSelect={setSelectedNodeId}
          onNodeMove={handleNodeMove}
          onNodeDrop={handleNodeDrop}
          onConnectionStart={handleConnectionStart}
          onConnectionEnd={handleConnectionEnd}
          onNodeDelete={handleNodeDelete}
          connectingFrom={connectingFrom}
        />

        {selectedNode && (
          <NodePanel
            node={selectedNode}
            onClose={() => setSelectedNodeId(null)}
            onUpdate={handleNodeUpdate}
            onDelete={() => handleNodeDelete(selectedNode.id)}
          />
        )}
      </div>
    </div>
  );
}
