
import * as React from 'react';
import { Wrench, ArrowUpRight, Check, ShieldCheck, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Skill } from '@/src/types';
import { cn } from '@/lib/utils';

interface SkillsPanelProps {
  skills: Skill[];
}

export function SkillsPanel({ skills }: SkillsPanelProps) {
  return (
    <div className="flex flex-col h-full border-t-2 border-muted bg-background">
      <div className="p-3 border-b flex items-center justify-between h-12 shrink-0 bg-muted/10">
        <div className="flex items-center gap-2">
          <Wrench className="h-3.5 h-3.5 text-muted-foreground/70" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/70">Skills</span>
        </div>
      </div>

      <ScrollArea className="flex-1 p-4">
        <div className="space-y-3">
          {skills.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-20 text-center text-muted-foreground">
              <p className="text-[10px]">No skills invoked.</p>
            </div>
          ) : (
            skills.map((skill) => (
              <div 
                key={skill.id}
                className="group"
              >
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                  <h4 className="text-[11px] font-mono font-medium tracking-tight text-primary/80">
                    {skill.name.toLowerCase().replace(/\s+/g, '-')}
                  </h4>
                </div>
                <p className="text-[10px] text-muted-foreground leading-relaxed pl-3.5 border-l border-muted ml-[3px]">
                  {skill.description}
                </p>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
