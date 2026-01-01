export type NodeCategory = 'trigger' | 'action' | 'transform' | 'logic' | 'output';

export interface NodeDefinition {
  type: string;
  name: string;
  category: NodeCategory;
  description: string;
}

export interface WorkflowNode {
  id: string;
  type: string;
  category: NodeCategory;
  name: string;
  label: string;
  position: { x: number; y: number };
  data: Record<string, any>;
}

export interface Connection {
  id: string;
  sourceId: string;
  targetId: string;
}

export interface WorkflowState {
  nodes: WorkflowNode[];
  connections: Connection[];
  name: string;
}
