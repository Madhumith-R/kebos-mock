import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Server, 
  Monitor, 
  Shield, 
  Wifi, 
  HardDrive,
  Search,
  Filter,
  Maximize2,
  RefreshCw
} from 'lucide-react';

interface NetworkNode {
  id: string;
  ip: string;
  hostname: string;
  type: 'server' | 'workstation' | 'router' | 'switch' | 'firewall';
  status: 'online' | 'offline' | 'warning';
  connections: string[];
  threatLevel: 'low' | 'medium' | 'high';
  x?: number;
  y?: number;
}

interface NetworkTopologyProps {
  nodes: NetworkNode[];
  isLoading: boolean;
  onNodeSelect?: (node: NetworkNode) => void;
  onRefresh?: () => void;
}

export const NetworkTopology: React.FC<NetworkTopologyProps> = ({
  nodes,
  isLoading,
  onNodeSelect,
  onRefresh
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');

  const getNodeIcon = (type: NetworkNode['type']) => {
    switch (type) {
      case 'server': return Server;
      case 'workstation': return Monitor;
      case 'firewall': return Shield;
      case 'router':
      case 'switch': return Wifi;
      default: return HardDrive;
    }
  };

  const getNodeColor = (node: NetworkNode) => {
    if (node.status === 'offline') return '#6B7280';
    if (node.status === 'warning') return '#F59E0B';
    
    switch (node.threatLevel) {
      case 'high': return '#EF4444';
      case 'medium': return '#F59E0B';
      case 'low': return '#10B981';
      default: return '#3B82F6';
    }
  };

  const getStatusColor = (status: NetworkNode['status']) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'offline': return 'bg-gray-500';
      case 'warning': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const filteredNodes = nodes.filter(node => {
    const matchesSearch = node.hostname.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         node.ip.includes(searchTerm);
    const matchesFilter = filterType === 'all' || node.type === filterType;
    return matchesSearch && matchesFilter;
  });

  // Simple force-directed layout simulation
  useEffect(() => {
    if (!svgRef.current || nodes.length === 0) return;

    const svg = svgRef.current;
    const rect = svg.getBoundingClientRect();
    const width = rect.width || 800;
    const height = rect.height || 600;

    // Position nodes in a circular layout for demo
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 3;

    nodes.forEach((node, index) => {
      const angle = (index / nodes.length) * 2 * Math.PI;
      node.x = centerX + radius * Math.cos(angle);
      node.y = centerY + radius * Math.sin(angle);
    });
  }, [nodes]);

  const handleNodeClick = (node: NetworkNode) => {
    setSelectedNode(node);
    onNodeSelect?.(node);
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="h-96 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-3 text-gray-500">Loading network topology...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Network Topology</h3>
          <div className="flex items-center space-x-3">
            <button
              onClick={onRefresh}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              title="Refresh topology"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
              <Maximize2 className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* Search and Filter */}
        <div className="mt-4 flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search nodes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="relative">
            <Filter className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="server">Servers</option>
              <option value="workstation">Workstations</option>
              <option value="router">Routers</option>
              <option value="switch">Switches</option>
              <option value="firewall">Firewalls</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Topology Visualization */}
        <div className="flex-1 p-6">
          <div className="relative bg-gray-50 rounded-lg overflow-hidden" style={{ height: '500px' }}>
            <svg
              ref={svgRef}
              width="100%"
              height="100%"
              className="absolute inset-0"
            >
              {/* Connections */}
              {filteredNodes.map(node => 
                node.connections.map(connectionId => {
                  const targetNode = filteredNodes.find(n => n.id === connectionId);
                  if (!targetNode || !node.x || !node.y || !targetNode.x || !targetNode.y) return null;
                  
                  return (
                    <line
                      key={`${node.id}-${connectionId}`}
                      x1={node.x}
                      y1={node.y}
                      x2={targetNode.x}
                      y2={targetNode.y}
                      stroke="#E5E7EB"
                      strokeWidth="2"
                      opacity="0.6"
                    />
                  );
                })
              )}

              {/* Nodes */}
              {filteredNodes.map(node => {
                if (!node.x || !node.y) return null;
                
                return (
                  <g key={node.id}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="20"
                      fill={getNodeColor(node)}
                      stroke={selectedNode?.id === node.id ? '#3B82F6' : '#FFFFFF'}
                      strokeWidth={selectedNode?.id === node.id ? '3' : '2'}
                      className="cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => handleNodeClick(node)}
                    />
                    {/* Node Type Icon (simplified representation) */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="8"
                      fill="white"
                      className="cursor-pointer"
                      onClick={() => handleNodeClick(node)}
                    />
                    {/* Status indicator */}
                    <circle
                      cx={node.x + 15}
                      cy={node.y - 15}
                      r="4"
                      fill={node.status === 'online' ? '#10B981' : node.status === 'warning' ? '#F59E0B' : '#6B7280'}
                    />
                  </g>
                );
              })}
            </svg>
            
            {/* Legend */}
            <div className="absolute top-4 right-4 bg-white rounded-lg shadow-sm border border-gray-200 p-3">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Status</h4>
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-gray-600">Online</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-xs text-gray-600">Warning</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                  <span className="text-xs text-gray-600">Offline</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Node Details Panel */}
        <div className="w-80 border-l border-gray-200 p-6">
          <h4 className="text-sm font-medium text-gray-900 mb-4">Node Details</h4>
          
          {selectedNode ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="text-blue-600">
                    {React.createElement(getNodeIcon(selectedNode.type), { className: "w-6 h-6" })}
                  </div>
                  <div>
                    <h5 className="font-medium text-gray-900">{selectedNode.hostname}</h5>
                    <p className="text-sm text-gray-600">{selectedNode.ip}</p>
                  </div>
                  <div className={`w-3 h-3 rounded-full ${getStatusColor(selectedNode.status)}`}></div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Type:</span>
                    <span className="text-sm font-medium capitalize">{selectedNode.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <span className={`text-sm font-medium capitalize ${
                      selectedNode.status === 'online' ? 'text-green-600' :
                      selectedNode.status === 'warning' ? 'text-yellow-600' : 'text-gray-600'
                    }`}>
                      {selectedNode.status}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Threat Level:</span>
                    <span className={`text-sm font-medium capitalize ${
                      selectedNode.threatLevel === 'high' ? 'text-red-600' :
                      selectedNode.threatLevel === 'medium' ? 'text-yellow-600' : 'text-green-600'
                    }`}>
                      {selectedNode.threatLevel}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Connections:</span>
                    <span className="text-sm font-medium">{selectedNode.connections.length}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="text-center py-8">
              <div className="text-gray-400 mb-2">
                <Monitor className="w-8 h-8 mx-auto" />
              </div>
              <p className="text-sm text-gray-500">Click on a node to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};