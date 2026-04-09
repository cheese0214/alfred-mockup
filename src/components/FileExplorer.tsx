
import * as React from 'react';
import { FolderOpen, File, ChevronRight, ChevronDown, Upload, Search, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FileItem } from '@/src/types';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

interface FileExplorerProps {
  files: FileItem[];
  onSelectFolder: () => void;
}

export function FileExplorer({ files, onSelectFolder }: FileExplorerProps) {
  const [expandedFolders, setExpandedFolders] = React.useState<Set<string>>(new Set(['root', 'expenses']));
  const [showAuthPopup, setShowAuthPopup] = React.useState(false);

  const handleSelectFolder = () => {
    onSelectFolder();
    setShowAuthPopup(true);
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'new': return 'text-emerald-500';
      case 'modified': return 'text-amber-500';
      default: return 'text-muted-foreground/60';
    }
  };

  const renderItem = (item: FileItem, depth = 0) => {
    const isFolder = item.type === 'folder';
    const isExpanded = expandedFolders.has(item.id);

    return (
      <div key={item.id}>
        <div 
          className={cn(
            "flex items-center py-1.5 px-2 rounded hover:bg-accent/50 cursor-pointer text-[11px] group transition-colors",
            depth > 0 && "ml-3"
          )}
          onClick={() => isFolder && toggleFolder(item.id)}
        >
          {isFolder ? (
            <>
              {isExpanded ? <ChevronDown className="w-3 h-3 mr-1 text-muted-foreground" /> : <ChevronRight className="w-3 h-3 mr-1 text-muted-foreground" />}
              <FolderOpen className="w-3.5 h-3.5 mr-1.5 text-blue-400/80 fill-blue-400/10" />
            </>
          ) : (
            <File className={cn("w-3.5 h-3.5 mr-1.5 ml-4", getStatusColor(item.status))} />
          )}
          <span className={cn(
            "truncate font-medium",
            item.status === 'new' && "text-emerald-600",
            item.status === 'modified' && "text-amber-600"
          )}>
            {item.name}
          </span>
          {item.status && item.status !== 'original' && (
            <span className={cn(
              "ml-2 text-[8px] uppercase font-bold px-1 rounded border shrink-0",
              item.status === 'new' ? "border-emerald-200 text-emerald-600 bg-emerald-50" : "border-amber-200 text-amber-600 bg-amber-50"
            )}>
              {item.status}
            </span>
          )}
        </div>
        {isFolder && isExpanded && item.children?.map(child => renderItem(child, depth + 1))}
      </div>
    );
  };

  const toggleFolder = (id: string) => {
    const newSet = new Set(expandedFolders);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setExpandedFolders(newSet);
  };

  return (
    <div className="h-full flex flex-col bg-background relative">
      <div className="p-3 border-b flex items-center justify-between h-16 shrink-0 bg-muted/10">
        <div className="flex items-center gap-2">
          <FolderOpen className="h-3.5 h-3.5 text-muted-foreground/70" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/70">Workspace</span>
        </div>
        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={handleSelectFolder}>
          <FolderOpen className="h-3.5 h-3.5" />
        </Button>
      </div>

      {showAuthPopup && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-background border shadow-xl rounded-xl p-6 max-w-[240px] text-center space-y-4"
          >
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6 text-primary" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-semibold">Authorize Alfred</h3>
              <p className="text-[10px] text-muted-foreground leading-relaxed">
                Alfred needs permission to read and modify files in this folder.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <Button size="sm" className="w-full h-8 text-xs" onClick={() => setShowAuthPopup(false)}>
                Authorize Access
              </Button>
              <Button variant="ghost" size="sm" className="w-full h-8 text-xs" onClick={() => setShowAuthPopup(false)}>
                Cancel
              </Button>
            </div>
          </motion.div>
        </div>
      )}

      <ScrollArea className="flex-1 p-2">
        <div className="space-y-0.5">
          {files.length > 0 ? (
            files.map(file => renderItem(file))
          ) : (
            <div className="flex flex-col items-center justify-center h-40 text-center p-4">
              <Upload className="w-5 h-5 text-muted-foreground/30 mb-2" />
              <p className="text-[10px] text-muted-foreground">No folder selected</p>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="p-3 border-t bg-muted/5">
        <div className="border border-dashed rounded-md p-3 flex flex-col items-center justify-center text-center hover:bg-accent/50 transition-colors cursor-pointer group">
          <Upload className="w-3 h-3 mb-1 text-muted-foreground group-hover:text-primary transition-colors" />
          <span className="text-[9px] font-semibold text-muted-foreground uppercase tracking-wider">Drop to reference</span>
        </div>
      </div>
    </div>
  );
}
