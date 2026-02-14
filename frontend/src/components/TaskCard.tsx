
import React, { useState, useRef } from 'react';

export interface Task {
  id: string;
  title: string;
  description: string;
  tag: {
    color: string;
    label: string;
    icon?: string;
  };
  dueDate: string;
  assignees: number;
  progress: {
    completed: number;
    total: number;
  };
  priority?: 'high' | 'medium' | 'low';
  icon?: string;
  image?: string;
  metrics?: {
    accuracy?: string;
    performance?: string;
    cost?: string;
  };
}

interface TaskCardProps {
  task: Task;
  onDragStart: (e: React.DragEvent, task: Task) => void;
  onDragEnd: () => void;
  onStatusChange: (taskId: string, newStatus: string) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onDragStart, onDragEnd, onStatusChange }) => {
  const [isDragging, setIsDragging] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleDragStart = (e: React.DragEvent) => {
    setIsDragging(true);
    
    // Add ghost image effect
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const ghostImage = cardRef.current.cloneNode(true) as HTMLDivElement;
      ghostImage.style.position = 'absolute';
      ghostImage.style.top = '-1000px';
      ghostImage.style.opacity = '0.8';
      document.body.appendChild(ghostImage);
      e.dataTransfer.setDragImage(ghostImage, rect.width / 2, rect.height / 2);
      
      // Clean up the ghost element after drag
      setTimeout(() => {
        document.body.removeChild(ghostImage);
      }, 0);
    }
    
    onDragStart(e, task);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    onDragEnd();
  };
  
  // Generate tag background class using only grey/white colors
  const getTagClass = () => {
    return 'bg-muted/50 text-muted-foreground border border-border';
  };

  // Priority colors
  const getPriorityColor = () => {
    switch(task.priority) {
      case 'high': return 'border-red-500/50 bg-red-500/5';
      case 'medium': return 'border-amber-500/50 bg-amber-500/5';
      case 'low': return 'border-green-500/50 bg-green-500/5';
      default: return 'border-border';
    }
  };

  return (
    <div
      ref={cardRef}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={`task-card relative p-4 bg-gradient-to-br from-card to-card/80 rounded-xl border  shadow-sm hover:shadow-xl transition-all duration-300 min-h-[200px] flex flex-col overflow-hidden group ${getPriorityColor()} ${isDragging ? 'dragging opacity-50' : ''}`}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
      </div>
      
      {/* Priority Indicator */}
      {/* {task.priority && (
        <div className={`absolute top-0 left-0 w-1 h-full ${
          task.priority === 'high' ? 'bg-red-500' : 
          task.priority === 'medium' ? 'bg-amber-500' : 
          'bg-green-500'
        }`} />
      )} */}
      
      {/* Header with tag and due date */}
      <div className="relative flex justify-between items-start mb-3 flex-shrink-0">
        <span className={`text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1.5 ${getTagClass()}`}>
          {task.tag.icon && <span>{task.tag.icon}</span>}
          {task.tag.label}
        </span>
        <div className="flex items-center gap-2">
          {task.priority && (
            <span className={`text-xs px-2 py-1 rounded-full font-medium ${
              task.priority === 'high' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
              task.priority === 'medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
              'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
            }`}>
              {task.priority}
            </span>
          )}
          <span className="text-muted-foreground text-xs flex items-center gap-1">
            📅 {task.dueDate}
          </span>
        </div>
      </div>
      
      {/* Task Icon and Title */}
      <div className="relative flex items-start gap-3 mb-3">
        {task.icon && (
          <div className="text-2xl flex-shrink-0 mt-0.5">
            {task.icon}
          </div>
        )}
        <div className="flex-1">
          <h5 className="font-semibold mb-1 text-foreground text-sm leading-tight line-clamp-2 group-hover:text-primary transition-colors">
            {task.title}
          </h5>
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {task.description}
          </p>
        </div>
      </div>
      
      {/* Metrics Section */}
      {task.metrics && (
        <div className="relative grid grid-cols-3 gap-2 mb-3 p-2 bg-muted/30 rounded-lg">
          {task.metrics.accuracy && (
            <div className="text-center">
              <div className="text-xs text-muted-foreground">Accuracy</div>
              <div className="text-sm font-bold text-primary">{task.metrics.accuracy}</div>
            </div>
          )}
          {task.metrics.performance && (
            <div className="text-center">
              <div className="text-xs text-muted-foreground">Speed</div>
              <div className="text-sm font-bold text-primary">{task.metrics.performance}</div>
            </div>
          )}
          {task.metrics.cost && (
            <div className="text-center">
              <div className="text-xs text-muted-foreground">Cost</div>
              <div className="text-sm font-bold text-primary">{task.metrics.cost}</div>
            </div>
          )}
        </div>
      )}
      
      {/* Main content area */}
      <div className="relative flex-1 flex flex-col min-h-0">
        
        {/* Footer with assignees and progress */}
        <div className="flex justify-between items-center flex-shrink-0 mt-auto">
          <div className="flex -space-x-1">
            {[...Array(task.assignees)].map((_, i) => {
              const colors = [
                'from-blue-500 to-blue-600',
                'from-purple-500 to-purple-600',
                'from-green-500 to-green-600',
                'from-amber-500 to-amber-600',
                'from-pink-500 to-pink-600'
              ];
              const initials = ['JD', 'AS', 'MK', 'RT', 'LP'];
              return (
                <div 
                  key={i}
                  className={`h-6 w-6 rounded-full bg-gradient-to-br ${colors[i % colors.length]} border-2 border-card flex items-center justify-center`}
                  title={`Team Member ${i + 1}`}
                >
                  <span className="text-[10px] font-semibold text-white">
                    {initials[i % initials.length]}
                  </span>
                </div>
              );
            })}
          </div>
          
          {task.progress.completed === task.progress.total ? (
            <span className="flex items-center gap-1 text-accent text-xs font-medium">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12L10 17L19 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {task.progress.completed}/{task.progress.total}
            </span>
          ) : (
            <span className="flex items-center gap-1 text-muted-foreground text-xs">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 12H16M8 16H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {task.progress.completed}/{task.progress.total}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
