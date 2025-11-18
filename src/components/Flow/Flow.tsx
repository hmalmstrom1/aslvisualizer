import { useCallback, useMemo } from 'react';
import * as React from 'react';
import * as ReactFlowComponents from '@xyflow/react';
import type { Node, Edge, NodeTypes } from '@xyflow/react';
import StateNode from '../StateNode/StateNode';
import { ASLDefinition } from '../../types/asl';

const {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  ReactFlowProvider,
} = ReactFlowComponents;

const nodeTypes: NodeTypes = {
  state: StateNode,
};

interface FlowProps {
  definition: ASLDefinition | null;
  onNodeClick: (node: Node) => void;
}

export default function Flow({ definition, onNodeClick }: FlowProps) {
  const [nodes, setNodes] = useNodesState<Node>([]);
  const [edges, setEdges] = useEdgesState<Edge>([]);

  // Process ASL definition and create nodes and edges
  useMemo(() => {
    if (!definition) return;

    const newNodes: Node[] = [];
    const newEdges: Edge[] = [];
    const visited = new Set<string>();
    const queue = [definition.StartAt];

    let x = 0;
    const ySpacing = 150;
    const xSpacing = 200;

    while (queue.length > 0) {
      const current = queue.shift();
      if (!current || visited.has(current)) continue;
      
      visited.add(current);
      const state = definition.States[current];
      if (!state) continue;

      // Calculate position
      const y = visited.size * ySpacing - ySpacing;
      
      // Add node
      newNodes.push({
        id: current,
        type: 'state',
        position: { x: x * xSpacing, y },
        data: { state, stateName: current },
      });

      // Add edges
      if (state.Next) {
        newEdges.push({
          id: `${current}-${state.Next}`,
          source: current,
          target: state.Next,
          animated: true,
        });
        queue.push(state.Next);
      }

      // Handle Choice states
      if (state.Type === 'Choice' && state.Choices) {
        state.Choices.forEach((choice: any, i: number) => {
          if (choice.Next) {
            newEdges.push({
              id: `${current}-choice-${i}`,
              source: current,
              target: choice.Next,
              animated: true,
              style: { stroke: '#9f7aea' },
              label: choice.Condition || `Choice ${i + 1}`,
            });
            queue.push(choice.Next);
          }
        });
        
        // Handle Default transition for Choice states
        if (state.Default) {
          newEdges.push({
            id: `${current}-default`,
            source: current,
            target: state.Default,
            animated: true,
            style: { stroke: '#e53e3e', strokeDasharray: '5,5' },
            label: 'Default',
          });
          queue.push(state.Default);
        }
      }

      // Handle branches (like in Parallel states)
      if (state.Branches) {
        state.Branches.forEach((branch: any, i: number) => {
          if (branch.StartAt) {
            newEdges.push({
              id: `${current}-branch-${i}`,
              source: current,
              target: branch.StartAt,
              animated: true,
              style: { stroke: '#9f7aea' },
            });
            queue.push(branch.StartAt);
          }
        });
      }

      x++;
    }

    setNodes(newNodes);
    setEdges(newEdges);
  }, [definition, setNodes, setEdges]);

  const onNodeClickHandler = useCallback((event: React.MouseEvent, node: Node) => {
    onNodeClick(node);
  }, [onNodeClick]);

  if (!definition) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-gray-500">Load an ASL definition to visualize the state machine</div>
      </div>
    );
  }

  return (
    <div className="h-full">
      <ReactFlowProvider>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodeClick={onNodeClickHandler}
          nodeTypes={nodeTypes}
          fitView
        >
          <Background />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </ReactFlowProvider>
    </div>
  );
}
