import React, { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import TaskColumn, { Column } from "./TaskColumn";
import { Task } from "./TaskCard";
import { Bot, Brain, Globe, Smartphone, Cloud, Sparkles, Cpu, CloudLightning, BarChart3 } from "lucide-react";

// ---- All datasets for different modules ---- //
const moduleData: Record<string, Column[]> = {
  "AI Solutions": [
    {
      id: "todo",
      title: "Planning",
      color: "muted",
      tasks: [
        {
          id: "ai1",
          title: "GPT-4 Integration",
          description: "Implement OpenAI GPT-4 API for advanced NLP capabilities with context management",
          tag: { color: "purple", label: "NLP", icon: "🧠" },
          dueDate: "Dec 20",
          assignees: 2,
          progress: { completed: 2, total: 5 },
          priority: "high",
          icon: "🤖",
          metrics: {
            accuracy: "98.5%",
            performance: "<100ms",
            cost: "$0.03/req"
          }
        },
        {
          id: "ai2",
          title: "Computer Vision Model",
          description: "Deploy YOLO v8 for real-time object detection in manufacturing",
          tag: { color: "blue", label: "Vision AI", icon: "👁️" },
          dueDate: "Dec 22",
          assignees: 1,
          progress: { completed: 1, total: 4 },
          priority: "medium",
          icon: "📷",
          metrics: {
            accuracy: "95.2%",
            performance: "30 FPS",
            cost: "$0.05/img"
          }
        },
        {
          id: "ai7",
          title: "Voice Recognition API",
          description: "Implement Whisper API for multi-language speech-to-text",
          tag: { color: "amber", label: "Audio AI", icon: "🎤" },
          dueDate: "Dec 23",
          assignees: 3,
          progress: { completed: 0, total: 6 },
          priority: "high",
          icon: "🗣️",
          metrics: {
            accuracy: "96.8%",
            performance: "Real-time",
            cost: "$0.006/min"
          }
        },
      ],
    },
    {
      id: "in-progress",
      title: "Development",
      color: "blue",
      tasks: [
        {
          id: "ai3",
          title: "Sentiment Analysis API",
          description: "Real-time sentiment analysis using BERT for social media monitoring",
          tag: { color: "accent", label: "Analytics", icon: "📊" },
          dueDate: "Dec 24",
          assignees: 1,
          progress: { completed: 3, total: 6 },
          priority: "medium",
          icon: "😊",
          metrics: {
            accuracy: "92.3%",
            performance: "200ms",
            cost: "$0.002/text"
          }
        },
        {
          id: "ai4",
          title: "Predictive Maintenance",
          description: "LSTM model for IoT sensor data to predict equipment failures 48hrs ahead",
          tag: { color: "amber", label: "Predictive", icon: "⚠️" },
          dueDate: "Dec 25",
          assignees: 2,
          progress: { completed: 4, total: 7 },
          priority: "high",
          icon: "🔧",
          metrics: {
            accuracy: "94.7%",
            performance: "5 sec",
            cost: "$50/month"
          }
        },
        {
          id: "ai8",
          title: "Document Intelligence",
          description: "OCR + NLP pipeline for automated document processing",
          tag: { color: "purple", label: "Document AI", icon: "📄" },
          dueDate: "Dec 26",
          assignees: 2,
          progress: { completed: 5, total: 8 },
          priority: "medium",
          icon: "📝",
          metrics: {
            accuracy: "99.1%",
            performance: "2 sec/page",
            cost: "$0.01/page"
          }
        },
      ],
    },
    {
      id: "testing",
      title: "Testing",
      color: "amber",
      tasks: [
        {
          id: "ai5",
          title: "Chatbot Performance",
          description: "A/B testing and optimization for multi-turn conversations",
          tag: { color: "purple", label: "Optimization", icon: "⚙️" },
          dueDate: "Dec 18",
          assignees: 1,
          progress: { completed: 4, total: 5 },
          priority: "low",
          icon: "💬",
          metrics: {
            accuracy: "97.2%",
            performance: "50ms",
            cost: "$0.001/msg"
          }
        },
        {
          id: "ai9",
          title: "Model Benchmarking",
          description: "Compare performance across GPT-4, Claude, and Gemini APIs",
          tag: { color: "blue", label: "Testing", icon: "🧪" },
          dueDate: "Dec 19",
          assignees: 2,
          progress: { completed: 3, total: 4 },
          priority: "medium",
          icon: "🏆",
          metrics: {
            accuracy: "Varies",
            performance: "Testing",
            cost: "Analysis"
          }
        },
      ],
    },
    {
      id: "deployed",
      title: "Deployed",
      color: "accent",
      tasks: [
        {
          id: "ai6",
          title: "Fraud Detection System",
          description: "Real-time transaction monitoring using ensemble ML models",
          tag: { color: "green", label: "Production", icon: "🔒" },
          dueDate: "Dec 15",
          assignees: 1,
          progress: { completed: 5, total: 5 },
          priority: "high",
          icon: "🚨",
          metrics: {
            accuracy: "99.9%",
            performance: "<10ms",
            cost: "$500/month"
          }
        },
        {
          id: "ai10",
          title: "AI Content Generator",
          description: "Marketing copy generation with brand voice fine-tuning",
          tag: { color: "accent", label: "Live", icon: "✨" },
          dueDate: "Dec 10",
          assignees: 2,
          progress: { completed: 10, total: 10 },
          priority: "medium",
          icon: "✍️",
          metrics: {
            accuracy: "Human-like",
            performance: "3 sec",
            cost: "$0.02/article"
          }
        },
      ],
    },
  ],
  
  "ML Models": [
    {
      id: "todo",
      title: "Data Prep",
      color: "muted",
      tasks: [
        {
          id: "ml1",
          title: "Dataset Collection",
          description: "Web scraping and data augmentation for 100K+ training samples",
          tag: { color: "blue", label: "Data", icon: "📁" },
          dueDate: "Dec 21",
          assignees: 2,
          progress: { completed: 1, total: 3 },
          priority: "high",
          icon: "📦",
          metrics: {
            accuracy: "N/A",
            performance: "10GB/hr",
            cost: "$200"
          }
        },
        {
          id: "ml6",
          title: "Feature Engineering",
          description: "Extract and transform features for model training",
          tag: { color: "purple", label: "Processing", icon: "🔄" },
          dueDate: "Dec 22",
          assignees: 1,
          progress: { completed: 0, total: 5 },
          priority: "medium",
          icon: "🎯",
          metrics: {
            accuracy: "N/A",
            performance: "1M rows/min",
            cost: "$50"
          }
        },
      ],
    },
    {
      id: "in-progress",
      title: "Training",
      color: "blue",
      tasks: [
        {
          id: "ml2",
          title: "Neural Network Training",
          description: "Train ResNet-152 on 8x A100 GPUs for image classification",
          tag: { color: "purple", label: "Deep Learning", icon: "🤖" },
          dueDate: "Dec 23",
          assignees: 1,
          progress: { completed: 60, total: 100 },
          priority: "high",
          icon: "🧠",
          metrics: {
            accuracy: "89.3%",
            performance: "12 hrs",
            cost: "$1,200"
          }
        },
        {
          id: "ml3",
          title: "Hyperparameter Tuning",
          description: "Bayesian optimization for learning rate and batch size",
          tag: { color: "amber", label: "Optimization", icon: "🎯" },
          dueDate: "Dec 24",
          assignees: 1,
          progress: { completed: 3, total: 5 },
          priority: "medium",
          icon: "🔧",
          metrics: {
            accuracy: "+2.1%",
            performance: "6 hrs",
            cost: "$300"
          }
        },
      ],
    },
    {
      id: "validation",
      title: "Validation",
      color: "amber",
      tasks: [
        {
          id: "ml4",
          title: "Model Evaluation",
          description: "Cross-validation and performance metrics",
          tag: { color: "accent", label: "Testing" },
          dueDate: "Dec 26",
          assignees: 2,
          progress: { completed: 2, total: 4 },
        },
      ],
    },
    {
      id: "production",
      title: "Production",
      color: "accent",
      tasks: [
        {
          id: "ml5",
          title: "Recommendation Engine",
          description: "Personalized product recommendations with 85% CTR",
          tag: { color: "green", label: "Live" },
          dueDate: "Dec 10",
          assignees: 1,
          progress: { completed: 5, total: 5 },
        },
      ],
    },
  ],
  
  "AI Chatbot": [
    {
      id: "todo",
      title: "To Do",
      color: "muted",
      tasks: [
        {
          id: "chat1",
          title: "Design chatbot flow",
          description: "Create conversational flow for lead qualification",
          tag: { color: "purple", label: "Conversation" },
          dueDate: "May 20",
          assignees: 2,
          progress: { completed: 2, total: 5 },
        },
        {
          id: "chat2",
          title: "Integrate WhatsApp API",
          description: "Set up message templates and sandbox testing",
          tag: { color: "blue", label: "Integration" },
          dueDate: "May 22",
          assignees: 1,
          progress: { completed: 1, total: 4 },
        },
      ],
    },
    {
      id: "in-progress",
      title: "In Progress",
      color: "blue",
      tasks: [
        {
          id: "chat3",
          title: "AI intent training",
          description: "Train model on FAQ and pricing questions",
          tag: { color: "accent", label: "AI Training" },
          dueDate: "May 24",
          assignees: 1,
          progress: { completed: 3, total: 6 },
        },
      ],
    },
    {
      id: "in-review",
      title: "In Review",
      color: "amber",
      tasks: [
        {
          id: "chat4",
          title: "Bot personality tuning",
          description: "Review tone, empathy, and language consistency",
          tag: { color: "purple", label: "UX" },
          dueDate: "May 18",
          assignees: 1,
          progress: { completed: 4, total: 5 },
        },
      ],
    },
    {
      id: "completed",
      title: "Completed",
      color: "accent",
      tasks: [
        {
          id: "chat5",
          title: "Connect with CRM",
          description: "Auto-sync leads into HubSpot database",
          tag: { color: "blue", label: "Integration" },
          dueDate: "May 15",
          assignees: 1,
          progress: { completed: 3, total: 3 },
        },
      ],
    },
  ],

  "Web Development": [
    {
      id: "todo",
      title: "To Do",
      color: "muted",
      tasks: [
        {
          id: "web1",
          title: "Homepage wireframe",
          description: "Design the structure of hero + features section",
          tag: { color: "purple", label: "Design" },
          dueDate: "May 20",
          assignees: 1,
          progress: { completed: 0, total: 4 },
        },
      ],
    },
    {
      id: "in-progress",
      title: "In Progress",
      color: "blue",
      tasks: [
        {
          id: "web2",
          title: "API integration",
          description: "Connect frontend to Django REST API",
          tag: { color: "blue", label: "Backend" },
          dueDate: "May 22",
          assignees: 1,
          progress: { completed: 2, total: 5 },
        },
        {
          id: "web3",
          title: "Responsive navbar",
          description: "Add dropdown + hover animation using Tailwind",
          tag: { color: "purple", label: "UI" },
          dueDate: "May 23",
          assignees: 2,
          progress: { completed: 3, total: 4 },
        },
      ],
    },
    {
      id: "completed",
      title: "Completed",
      color: "accent",
      tasks: [
        {
          id: "web4",
          title: "Setup hosting on VPS",
          description: "Deploy staging build on Hostinger",
          tag: { color: "accent", label: "DevOps" },
          dueDate: "May 17",
          assignees: 1,
          progress: { completed: 4, total: 4 },
        },
      ],
    },
  ],

  "Mobile Apps": [
    {
      id: "todo",
      title: "To Do",
      color: "muted",
      tasks: [
        {
          id: "mob1",
          title: "Login UI design",
          description: "Create onboarding + login screens in Figma",
          tag: { color: "purple", label: "UI" },
          dueDate: "May 20",
          assignees: 1,
          progress: { completed: 1, total: 5 },
        },
      ],
    },
    {
      id: "in-progress",
      title: "In Progress",
      color: "blue",
      tasks: [
        {
          id: "mob2",
          title: "Push notifications",
          description: "Integrate Firebase Cloud Messaging",
          tag: { color: "blue", label: "Integration" },
          dueDate: "May 22",
          assignees: 1,
          progress: { completed: 2, total: 3 },
        },
      ],
    },
    {
      id: "completed",
      title: "Completed",
      color: "accent",
      tasks: [
        {
          id: "mob3",
          title: "App Store setup",
          description: "Prepare metadata and publish test build",
          tag: { color: "accent", label: "Deployment" },
          dueDate: "May 18",
          assignees: 1,
          progress: { completed: 4, total: 4 },
        },
      ],
    },
  ],

  "Cloud Services": [
    {
      id: "todo",
      title: "To Do",
      color: "muted",
      tasks: [
        {
          id: "ml1",
          title: "Dataset cleaning",
          description: "Preprocess input data for model training",
          tag: { color: "blue", label: "Data" },
          dueDate: "May 19",
          assignees: 2,
          progress: { completed: 1, total: 5 },
        },
      ],
    },
    {
      id: "in-progress",
      title: "In Progress",
      color: "blue",
      tasks: [
        {
          id: "ml2",
          title: "Model training",
          description: "Train and tune XGBoost model on sample data",
          tag: { color: "accent", label: "Modeling" },
          dueDate: "May 21",
          assignees: 1,
          progress: { completed: 3, total: 6 },
        },
      ],
    },
    {
      id: "completed",
      title: "Completed",
      color: "accent",
      tasks: [
        {
          id: "ml3",
          title: "Deploy inference API",
          description: "Expose REST endpoint for predictions",
          tag: { color: "blue", label: "Deployment" },
          dueDate: "May 15",
          assignees: 1,
          progress: { completed: 3, total: 3 },
        },
      ],
    },
  ],

  "GPT-4 API": [
    {
      id: "todo",
      title: "To Do",
      color: "muted",
      tasks: [
        {
          id: "oai1",
          title: "Set up environment variables",
          description: "Store and secure API keys",
          tag: { color: "blue", label: "Setup" },
          dueDate: "May 18",
          assignees: 1,
          progress: { completed: 1, total: 3 },
        },
      ],
    },
    {
      id: "in-progress",
      title: "In Progress",
      color: "blue",
      tasks: [
        {
          id: "oai2",
          title: "Chat completions",
          description: "Integrate GPT endpoints for chatbot feature",
          tag: { color: "accent", label: "Integration" },
          dueDate: "May 20",
          assignees: 2,
          progress: { completed: 2, total: 5 },
        },
      ],
    },
    {
      id: "completed",
      title: "Completed",
      color: "accent",
      tasks: [
        {
          id: "oai3",
          title: "Embedding search feature",
          description: "Implement text-embedding search pipeline",
          tag: { color: "purple", label: "AI" },
          dueDate: "May 15",
          assignees: 1,
          progress: { completed: 3, total: 3 },
        },
      ],
    },
  ],

  "TensorFlow": [
    {
      id: "todo",
      title: "To Do",
      color: "muted",
      tasks: [
        {
          id: "tf1",
          title: "Setup TensorFlow Environment",
          description: "Configure GPU support and dependencies",
          tag: { color: "blue", label: "Setup" },
          dueDate: "Dec 19",
          assignees: 1,
          progress: { completed: 1, total: 2 },
        },
      ],
    },
    {
      id: "in-progress",
      title: "In Progress",
      color: "blue",
      tasks: [
        {
          id: "tf2",
          title: "Deploy TF Model",
          description: "Serve model via TensorFlow Serving",
          tag: { color: "purple", label: "ML Ops" },
          dueDate: "Dec 22",
          assignees: 2,
          progress: { completed: 2, total: 5 },
        },
      ],
    },
    {
      id: "completed",
      title: "Completed",
      color: "accent",
      tasks: [
        {
          id: "fb3",
          title: "Auth Integration",
          description: "Enable email/password & Google sign-in",
          tag: { color: "blue", label: "Auth" },
          dueDate: "May 17",
          assignees: 1,
          progress: { completed: 3, total: 3 },
        },
      ],
    },
  ],

  "AWS/Azure": [
    {
      id: "todo",
      title: "Setup",
      color: "muted",
      tasks: [
        {
          id: "cloud1",
          title: "Configure Auto-scaling",
          description: "Setup EC2 auto-scaling for ML workloads",
          tag: { color: "blue", label: "Infrastructure" },
          dueDate: "Dec 19",
          assignees: 1,
          progress: { completed: 1, total: 3 },
        },
      ],
    },
    {
      id: "in-progress",
      title: "Deployment",
      color: "blue",
      tasks: [
        {
          id: "cloud2",
          title: "SageMaker Pipeline",
          description: "Deploy ML models using AWS SageMaker",
          tag: { color: "accent", label: "ML Ops" },
          dueDate: "Dec 21",
          assignees: 2,
          progress: { completed: 3, total: 6 },
        },
      ],
    },
    {
      id: "completed",
      title: "Production",
      color: "accent",
      tasks: [
        {
          id: "cloud3",
          title: "Lambda Functions",
          description: "Serverless AI inference endpoints deployed",
          tag: { color: "purple", label: "Serverless" },
          dueDate: "Dec 17",
          assignees: 1,
          progress: { completed: 5, total: 5 },
        },
      ],
    },
  ],
  
  "Real-time Analytics": [
    {
      id: "todo",
      title: "Planning",
      color: "muted",
      tasks: [
        {
          id: "rt1",
          title: "Design Dashboard",
          description: "Create real-time analytics UI mockups",
          tag: { color: "purple", label: "Design" },
          dueDate: "Dec 20",
          assignees: 1,
          progress: { completed: 2, total: 4 },
        },
      ],
    },
    {
      id: "in-progress",
      title: "Development",
      color: "blue",
      tasks: [
        {
          id: "rt2",
          title: "Stream Processing",
          description: "Implement Apache Kafka for data streaming",
          tag: { color: "accent", label: "Data Pipeline" },
          dueDate: "Dec 23",
          assignees: 2,
          progress: { completed: 4, total: 7 },
        },
      ],
    },
    {
      id: "completed",
      title: "Live",
      color: "accent",
      tasks: [
        {
          id: "rt3",
          title: "Monitoring System",
          description: "Real-time performance metrics dashboard",
          tag: { color: "green", label: "Production" },
          dueDate: "Dec 15",
          assignees: 1,
          progress: { completed: 5, total: 5 },
        },
      ],
    },
  ],
};

// ---- Component ---- //
interface TaskBoardProps {
  activeModule?: string; // Module name like "AI Chatbot"
  className?: string;
}

const TaskBoard: React.FC<TaskBoardProps> = ({
  activeModule = "AI Chatbot",
  className,
}) => {
  const [columns, setColumns] = useState<Column[]>(moduleData[activeModule]);
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);
  const [dragSourceColumn, setDragSourceColumn] = useState<string | null>(null);
  const { toast } = useToast();

  // 🔄 update columns when module changes
  useEffect(() => {
    setColumns(moduleData[activeModule] || []);
  }, [activeModule]);

  // ---- Drag and drop logic ---- //
  const handleTaskDragStart = (e: React.DragEvent, task: Task) => {
    e.dataTransfer.setData("taskId", task.id);
    setDraggedTask(task);

    const sourceColumn = columns.find((col) =>
      col.tasks.some((t) => t.id === task.id)
    );

    if (sourceColumn) {
      setDragSourceColumn(sourceColumn.id);
      e.dataTransfer.setData("sourceColumnId", sourceColumn.id);
    }
  };

  const handleTaskDragEnd = () => {
    setDraggedTask(null);
    setDragSourceColumn(null);
  };

  const handleDragOver = (e: React.DragEvent) => e.preventDefault();
  const handleDragLeave = (e: React.DragEvent) => e.preventDefault();
  const handleStatusChange = (taskId: string, newStatus: string) => {
    // Handle status change if needed
    console.log(`Task ${taskId} status changed to ${newStatus}`);
  };
  const handleDrop = (e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("taskId");
    const sourceColumnId = e.dataTransfer.getData("sourceColumnId");
    if (!taskId || !sourceColumnId || sourceColumnId === targetColumnId) return;

    const newColumns = columns.map((column) => {
      if (column.id === sourceColumnId) {
        return {
          ...column,
          tasks: column.tasks.filter((t) => t.id !== taskId),
        };
      }
      if (column.id === targetColumnId) {
        const taskToMove = columns
          .find((col) => col.id === sourceColumnId)
          ?.tasks.find((t) => t.id === taskId);
        if (taskToMove)
          return { ...column, tasks: [...column.tasks, taskToMove] };
      }
      return column;
    });

    setColumns(newColumns);
    const targetColumn = columns.find((col) => col.id === targetColumnId);
    if (targetColumn && draggedTask) {
      toast({
        title: "Task moved",
        description: `${draggedTask.title} moved to ${targetColumn.title}`,
      });
    }
  };

  return (
    <div className="relative w-full h-full">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-50" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.02]" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      />
      
      {/* Header Section */}
      <div className="relative mb-6 px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-8 bg-gradient-to-b from-primary to-primary/60 rounded-full" />
            <div className="flex items-center gap-2">
              {(() => {
                const iconMap: Record<string, React.ReactNode> = {
                  "AI Solutions": <Bot className="w-5 h-5" />,
                  "ML Models": <Brain className="w-5 h-5" />,
                  "Web Development": <Globe className="w-5 h-5" />,
                  "Mobile Apps": <Smartphone className="w-5 h-5" />,
                  "Cloud Services": <Cloud className="w-5 h-5" />,
                  "GPT-4 API": <Sparkles className="w-5 h-5" />,
                  "TensorFlow": <Cpu className="w-5 h-5" />,
                  "AWS/Azure": <CloudLightning className="w-5 h-5" />,
                  "Real-time Analytics": <BarChart3 className="w-5 h-5" />
                };
                return iconMap[activeModule] || <BarChart3 className="w-5 h-5" />;
              })()}
              <h3 className="text-lg font-semibold text-foreground">
                {activeModule}
              </h3>
            </div>
            <p className="text-sm text-muted-foreground">
              {columns.reduce((acc, col) => acc + col.tasks.length, 0)} active tasks
            </p>
          </div>
          
          {/* Stats */}
          <div className="flex gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {columns.reduce((acc, col) => 
                  acc + col.tasks.filter(t => t.priority === 'high').length, 0
                )}
              </div>
              <div className="text-xs text-muted-foreground">High Priority</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">
                {columns.reduce((acc, col) => 
                  acc + col.tasks.filter(t => t.progress.completed === t.progress.total).length, 0
                )}
              </div>
              <div className="text-xs text-muted-foreground">Completed</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Task Columns */}
      <div className={`relative flex gap-4 overflow-x-auto pb-4 px-4 ${className}`}>
        {Array.isArray(columns) &&
          columns.map((column) => (
            <TaskColumn
              key={column.id}
              column={column}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onTaskDragStart={handleTaskDragStart}
              onTaskDragEnd={handleTaskDragEnd}
              onStatusChange={handleStatusChange}
            />
          ))}
      </div>
    </div>
  );
};

export default TaskBoard;
