import { useMemo } from 'react';
import type { WorkflowNode, Connection } from '../../types/workflow';

interface ConnectionLinesProps {
  nodes: WorkflowNode[];
  connections: Connection[];
  connectingFrom: string | null;
  mousePos: { x: number; y: number };
}

function getBezierPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number
): string {
  const dx = Math.abs(x2 - x1);
  const controlOffset = Math.min(dx * 0.5, 150);

  return `M ${x1} ${y1} C ${x1 + controlOffset} ${y1}, ${x2 - controlOffset} ${y2}, ${x2} ${y2}`;
}

export function ConnectionLines({ nodes, connections, connectingFrom, mousePos }: ConnectionLinesProps) {
  const nodeMap = useMemo(() => {
    const map = new Map<string, WorkflowNode>();
    nodes.forEach(n => map.set(n.id, n));
    return map;
  }, [nodes]);

  const lines = useMemo(() => {
    return connections.map(conn => {
      const source = nodeMap.get(conn.sourceId);
      const target = nodeMap.get(conn.targetId);
      if (!source || !target) return null;

      const x1 = source.position.x + 180;
      const y1 = source.position.y + 40;
      const x2 = target.position.x;
      const y2 = target.position.y + 40;

      return {
        id: conn.id,
        path: getBezierPath(x1, y1, x2, y2),
      };
    }).filter(Boolean);
  }, [connections, nodeMap]);

  const connectingLine = useMemo(() => {
    if (!connectingFrom) return null;
    const source = nodeMap.get(connectingFrom);
    if (!source) return null;

    const x1 = source.position.x + 180;
    const y1 = source.position.y + 40;
    const x2 = mousePos.x;
    const y2 = mousePos.y;

    return getBezierPath(x1, y1, x2, y2);
  }, [connectingFrom, nodeMap, mousePos]);

  return (
    <g>
      {lines.map(line => line && (
        <path
          key={line.id}
          d={line.path}
          className="connection-line"
          markerEnd="url(#arrowhead)"
        />
      ))}
      {connectingLine && (
        <path
          d={connectingLine}
          className="connection-line active"
          strokeDasharray="5,5"
        />
      )}
      <defs>
        <marker
          id="arrowhead"
          markerWidth="10"
          markerHeight="7"
          refX="9"
          refY="3.5"
          orient="auto"
        >
          <polygon
            points="0 0, 10 3.5, 0 7"
            fill="hsl(var(--muted-foreground))"
          />
        </marker>
      </defs>
    </g>
  );
}
