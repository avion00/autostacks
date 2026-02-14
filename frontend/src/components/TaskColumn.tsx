
import React, { useState } from 'react';
import TaskCard, { Task } from './TaskCard';

export interface Column {
  id: string;
  title: string;
  color: string;
  tasks: Task[];
}

interface TaskColumnProps {
  column: Column;
  onDrop: (e: React.DragEvent, columnId: string) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: (e: React.DragEvent) => void;
  onTaskDragStart: (e: React.DragEvent, task: Task) => void;
  onTaskDragEnd: () => void;
  onStatusChange: (taskId: string, newStatus: string) => void;
}

const TaskColumn: React.FC<TaskColumnProps> = ({
  column,
  onDrop,
  onDragOver,
  onDragLeave,
  onTaskDragStart,
  onTaskDragEnd,
  onStatusChange
}) => {
  const [isOver, setIsOver] = useState(false);
  
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsOver(true);
    onDragOver(e);
  };
  
  const handleDragLeave = (e: React.DragEvent) => {
    setIsOver(false);
    onDragLeave(e);
  };
  
  const handleDrop = (e: React.DragEvent) => {
    setIsOver(false);
    onDrop(e, column.id);
  };

  // Get column color based on status
  const getColumnColor = () => {
    switch(column.id) {
      case 'todo':
      case 'planning':
        return 'from-slate-500/10 to-slate-500/5 border-slate-500/30';
      case 'in-progress':
      case 'development':
      case 'training':
        return 'from-blue-500/10 to-blue-500/5 border-blue-500/30';
      case 'testing':
      case 'validation':
      case 'in-review':
        return 'from-amber-500/10 to-amber-500/5 border-amber-500/30';
      case 'completed':
      case 'deployed':
      case 'production':
      case 'live':
        return 'from-green-500/10 to-green-500/5 border-green-500/30';
      default:
        return 'from-card to-card/80 border-border';
    }
  };

  const getColumnIcon = () => {
    switch(column.id) {
      case 'todo':
      case 'planning':
        return '📋';
      case 'in-progress':
      case 'development':
      case 'training':
        return '⚡';
      case 'testing':
      case 'validation':
      case 'in-review':
        return '🔍';
      case 'completed':
      case 'deployed':
      case 'production':
      case 'live':
        return '✅';
      default:
        return '📌';
    }
  };

  return (
    <div 
      className={`flex flex-col w-80 min-w-80 rounded-xl border backdrop-blur-sm transition-all duration-300 bg-gradient-to-b ${
        isOver ? 'scale-[1.02] shadow-2xl border-primary/50' : getColumnColor()
      } ${!isOver && 'hover:shadow-lg'}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="p-4 border-b border-border/50 bg-gradient-to-r from-transparent via-white/5 to-transparent">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-xl">{getColumnIcon()}</span>
            <h4 className="font-semibold text-base text-foreground">{column.title}</h4>
            <span className="text-xs bg-background/50 px-2.5 py-1 rounded-full text-muted-foreground font-medium">
              {column.tasks.length}
            </span>
          </div>
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        {/* Progress bar */}
        <div className="w-full h-1 bg-muted/30 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary to-primary/60 transition-all duration-500"
            style={{ 
              width: `${(column.tasks.filter(t => t.progress?.completed === t.progress?.total).length / Math.max(column.tasks.length, 1)) * 100}%` 
            }}
          />
        </div>
      </div>
      
      <div className="p-2 flex-1 space-y-2 overflow-auto">
        {column.tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDragStart={onTaskDragStart}
            onDragEnd={onTaskDragEnd}
            onStatusChange={onStatusChange}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskColumn;
