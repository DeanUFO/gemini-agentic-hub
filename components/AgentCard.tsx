
import React from 'react';
import { AgentProfile } from '../types';

interface AgentCardProps {
  agent: AgentProfile;
  isSelected: boolean;
  onSelect: (agent: AgentProfile) => void;
}

export const AgentCard: React.FC<AgentCardProps> = ({ agent, isSelected, onSelect }) => {
  return (
    <button
      onClick={() => onSelect(agent)}
      className={`w-full p-4 mb-3 rounded-xl transition-all duration-200 border text-left flex items-start space-x-3 ${
        isSelected
          ? 'bg-blue-600/20 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.2)]'
          : 'bg-slate-800/50 border-slate-700 hover:border-slate-500 hover:bg-slate-800'
      }`}
    >
      <span className="text-2xl mt-1">{agent.icon}</span>
      <div>
        <h3 className="font-semibold text-slate-100">{agent.role}</h3>
        <p className="text-xs text-slate-400 mt-1 line-clamp-2">{agent.description}</p>
        <div className="mt-2 flex items-center space-x-2">
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-400 uppercase tracking-wider font-medium">
            {agent.model.split('-')[1].toUpperCase()}
          </span>
        </div>
      </div>
    </button>
  );
};
