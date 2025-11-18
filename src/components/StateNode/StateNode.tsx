import React from 'react';
import { Handle, Position, NodeProps, Node } from '@xyflow/react';
import { ASLState } from '../../types/asl';

const stateColors: Record<string, string> = {
  Task: '#3182ce',
  Choice: '#805ad5',
  Wait: '#d69e2e',
  Succeed: '#38a169',
  Fail: '#e53e3e',
  Pass: '#718096',  
  Parallel: '#d53f8c',
  Map: '#3182ce',
};

interface StateNodeData extends Record<string, unknown> {
  state: ASLState;
  stateName: string;
}

type StateNode = Node<StateNodeData>;

export default function StateNode({ data, selected, dragging }: NodeProps<StateNode>) {
  const { state, stateName } = data;
  const bgColor = stateColors[state.Type] || '#4a5568';
  
  const getStateSubtitle = () => {
    switch (state.Type) {
      case 'Choice':
        const choiceCount = state.Choices?.length || 0;
        return `Choice (${choiceCount} options)`;
      case 'Fail':
        return state.Error ? `Fail: ${state.Error}` : 'Fail';
      case 'Task':
        return state.Resource?.split(':').pop() || 'Task';
      default:
        return state.Type;
    }
  };
  
  return (
    <div 
      className={`rounded-lg p-3 shadow-md text-white min-w-[180px] max-w-[240px] cursor-pointer transition-opacity ${
        selected ? 'ring-2 ring-blue-400' : ''
      } ${
        dragging ? 'opacity-50' : 'hover:opacity-90'
      }`}
      style={{ backgroundColor: bgColor }}
    >
      <div className="font-bold text-sm mb-1">{stateName}</div>
      <div className="text-xs truncate opacity-75">
        {getStateSubtitle()}
      </div>
      
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
