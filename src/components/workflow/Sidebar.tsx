import { useMemo } from 'react';
import { Search } from 'lucide-react';
import { nodeDefinitions } from '../../data/nodeDefinitions';
import { NodeIcon } from './NodeIcon';
import type { NodeCategory } from '../../types/workflow';

interface SidebarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onDragStart: (type: string, category: NodeCategory, name: string) => void;
}

const categoryOrder: NodeCategory[] = ['trigger', 'action', 'transform', 'logic', 'output'];
const categoryLabels: Record<NodeCategory, string> = {
  trigger: 'Triggers',
  action: 'Actions',
  transform: 'Transform',
  logic: 'Logic',
  output: 'Output',
};

export function Sidebar({ searchQuery, onSearchChange, onDragStart }: SidebarProps) {
  const filteredNodes = useMemo(() => {
    if (!searchQuery) return nodeDefinitions;
    const query = searchQuery.toLowerCase();
    return nodeDefinitions.filter(
      n => n.name.toLowerCase().includes(query) || n.description.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const groupedNodes = useMemo(() => {
    const groups: Record<NodeCategory, typeof nodeDefinitions> = {
      trigger: [],
      action: [],
      transform: [],
      logic: [],
      output: [],
    };
    filteredNodes.forEach(node => {
      groups[node.category].push(node);
    });
    return groups;
  }, [filteredNodes]);

  const handleDragStart = (e: React.DragEvent, type: string, category: NodeCategory, name: string) => {
    e.dataTransfer.setData('nodeType', type);
    e.dataTransfer.setData('nodeCategory', category);
    e.dataTransfer.setData('nodeName', name);
    e.dataTransfer.effectAllowed = 'copy';
    onDragStart(type, category, name);
  };

  return (
    <div className="n8n-sidebar flex flex-col h-full overflow-hidden">
      <div className="p-3 border-b border-white/5">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search nodes..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 outline-none focus:border-primary/50 transition-colors"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-2">
        {categoryOrder.map(category => {
          const nodes = groupedNodes[category];
          if (nodes.length === 0) return null;

          return (
            <div key={category} className="mb-2">
              <div className="sidebar-title text-gray-400">{categoryLabels[category]}</div>
              <div className="sidebar-section">
                {nodes.map(node => (
                  <div
                    key={node.type}
                    className="sidebar-item text-gray-300"
                    draggable
                    onDragStart={(e) => handleDragStart(e, node.type, node.category, node.name)}
                  >
                    <div className={`node-icon-wrapper ${node.category}`}>
                      <NodeIcon type={node.type} size={16} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">{node.name}</div>
                      <div className="text-xs text-gray-500 truncate">{node.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
