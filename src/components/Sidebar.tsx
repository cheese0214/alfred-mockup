
import * as React from 'react';
import { motion } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  List, 
  LayoutDashboard, 
  PlayCircle, 
  Clock, 
  CheckCircle2,
  Plus,
  Sparkles,
  Settings,
  LogOut,
  User,
  Wrench
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Task, TaskStatus } from '@/src/types';
import { cn } from '@/lib/utils';

interface SidebarProps {
  tasks: Task[];
  onAddTask: () => void;
  viewMode: 'list' | 'kanban';
  setViewMode: (mode: 'list' | 'kanban') => void;
  onSelectTask: (id: string) => void;
  selectedTaskId: string | null;
}

export function Sidebar({ 
  tasks, 
  onAddTask, 
  viewMode, 
  setViewMode, 
  onSelectTask,
  selectedTaskId 
}: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = React.useState(false);
  const [isHoveringLogo, setIsHoveringLogo] = React.useState(false);

  const getStatusIcon = (status: TaskStatus) => {
    switch (status) {
      case 'running':
        return <PlayCircle className="w-4 h-4 text-blue-500 animate-pulse" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-amber-500" />;
      case 'completed':
        return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
    }
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    const order: Record<TaskStatus, number> = { pending: 0, running: 1, completed: 2 };
    return order[a.status] - order[b.status];
  });

  return (
    <motion.div
      initial={false}
      animate={{ width: isCollapsed ? '64px' : '280px' }}
      className="h-full border-r bg-muted/10 flex flex-col relative z-20"
    >
      <div 
        className="p-4 flex items-center justify-between border-b h-16 shrink-0 relative"
        onMouseEnter={() => setIsHoveringLogo(true)}
        onMouseLeave={() => setIsHoveringLogo(false)}
      >
        <div className={cn(
          "flex items-center gap-2 transition-opacity duration-200",
          isCollapsed && isHoveringLogo ? "opacity-0 pointer-events-none" : "opacity-100"
        )}>
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          {!isCollapsed && (
            <motion.h2 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-bold text-lg tracking-tight"
            >
              Alfred
            </motion.h2>
          )}
        </div>

        {(isHoveringLogo || !isCollapsed) && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className={cn(
              "absolute z-30 bg-background border shadow-sm rounded-full h-6 w-6 transition-all duration-200", 
              !isCollapsed ? "-right-3 top-6" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            )}
          >
            {isCollapsed ? <ChevronRight className="h-3 w-3" /> : <ChevronLeft className="h-3 w-3" />}
          </Button>
        )}
      </div>

      <div className="p-4 space-y-4 shrink-0 flex flex-col items-center">
        <Button 
          className={cn("w-full shadow-sm", isCollapsed && "w-8 h-8 p-0 rounded-full")} 
          onClick={onAddTask}
          size={isCollapsed ? "icon" : "default"}
        >
          <Plus className="w-4 h-4" />
          {!isCollapsed && <span className="ml-2">New Task</span>}
        </Button>
        
        {!isCollapsed && (
          <div className="flex p-1 bg-muted rounded-lg w-full">
            <Button 
              variant="ghost" 
              size="sm" 
              className={cn(
                "flex-1 h-7 text-[10px] uppercase tracking-wider font-semibold transition-all", 
                viewMode === 'list' ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
              onClick={() => setViewMode('list')}
            >
              <List className="w-3 h-3 mr-1.5" />
              List
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className={cn(
                "flex-1 h-7 text-[10px] uppercase tracking-wider font-semibold transition-all", 
                viewMode === 'kanban' ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
              onClick={() => setViewMode('kanban')}
            >
              <LayoutDashboard className="w-3 h-3 mr-1.5" />
              Board
            </Button>
          </div>
        )}
      </div>

      {!isCollapsed && (
        <ScrollArea className="flex-1">
          <div className="p-3 space-y-1">
            {sortedTasks.map((task) => (
              <button 
                key={task.id}
                onClick={() => onSelectTask(task.id)}
                className={cn(
                  "w-full p-3 rounded-xl border text-left transition-all group relative overflow-hidden",
                  selectedTaskId === task.id 
                    ? "bg-background border-primary/20 shadow-sm" 
                    : "bg-transparent border-transparent hover:bg-muted/50"
                )}
              >
                <div className="flex items-start justify-between mb-1">
                  <h3 className={cn(
                    "font-medium text-xs truncate pr-2",
                    selectedTaskId === task.id ? "text-primary" : "text-foreground"
                  )}>
                    {task.title}
                  </h3>
                  {getStatusIcon(task.status)}
                </div>
                <p className="text-[10px] text-muted-foreground line-clamp-1">
                  {task.description}
                </p>
                {selectedTaskId === task.id && (
                  <motion.div 
                    layoutId="active-indicator"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-primary"
                  />
                )}
              </button>
            ))}
          </div>
        </ScrollArea>
      )}

      <div className={cn(
        "mt-auto p-4 flex",
        isCollapsed ? "justify-center" : "justify-start"
      )}>
        <DropdownMenu>
          <DropdownMenuTrigger className="outline-none group">
            <Avatar className="h-9 w-9 border shadow-sm group-hover:border-primary/30 transition-colors">
              <AvatarImage src="https://github.com/cheesezhao.png" />
              <AvatarFallback className="bg-primary/5 text-primary text-[10px] font-bold">CZ</AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" side={isCollapsed ? "right" : "top"} className="w-56 mb-2">
            <DropdownMenuItem className="cursor-pointer">
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
              <Wrench className="mr-2 h-4 w-4" />
              <span>Skills</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive cursor-pointer focus:text-destructive focus:bg-destructive/5">
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </motion.div>
  );
}
