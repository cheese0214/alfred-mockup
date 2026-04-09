
import * as React from 'react';
import { Task, TaskStatus } from '@/src/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { PlayCircle, Clock, CheckCircle2, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'motion/react';

interface KanbanBoardProps {
  tasks: Task[];
  onSelectTask: (id: string) => void;
}

export function KanbanBoard({ tasks, onSelectTask }: KanbanBoardProps) {
  const columns: { status: TaskStatus; label: string; color: string }[] = [
    { status: 'pending', label: 'Pending', color: 'bg-amber-500' },
    { status: 'running', label: 'Doing', color: 'bg-blue-500' },
    { status: 'completed', label: 'Done', color: 'bg-emerald-500' },
  ];

  const getStatusIcon = (status: TaskStatus) => {
    switch (status) {
      case 'running': return <PlayCircle className="w-4 h-4 text-blue-500 animate-pulse" />;
      case 'pending': return <Clock className="w-4 h-4 text-amber-500" />;
      case 'completed': return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
    }
  };

  return (
    <div className="flex-1 bg-muted/20 p-6 overflow-hidden flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold tracking-tight">Alfred Board</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">Filter</Button>
          <Button size="sm">Share Board</Button>
        </div>
      </div>

      <div className="flex-1 flex gap-6 overflow-x-auto pb-4">
        {columns.map((col) => (
          <div key={col.status} className="flex-1 min-w-[300px] flex flex-col gap-4">
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${col.color}`} />
                <h3 className="font-semibold text-sm uppercase tracking-wider">{col.label}</h3>
                <Badge variant="secondary" className="ml-2 h-5 px-1.5 text-[10px]">
                  {tasks.filter(t => t.status === col.status).length}
                </Badge>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </div>

            <ScrollArea className="flex-1">
              <div className="space-y-3 pr-4">
                {tasks
                  .filter((t) => t.status === col.status)
                  .map((task) => (
                    <motion.div
                      layoutId={task.id}
                      key={task.id}
                      onClick={() => onSelectTask(task.id)}
                      className="bg-background border rounded-xl p-4 shadow-sm hover:shadow-md hover:border-primary/20 transition-all cursor-pointer group"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-sm leading-tight group-hover:text-primary transition-colors">
                          {task.title}
                        </h4>
                        {getStatusIcon(task.status)}
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {task.description}
                      </p>
                    </motion.div>
                  ))}
              </div>
            </ScrollArea>
          </div>
        ))}
      </div>
    </div>
  );
}
