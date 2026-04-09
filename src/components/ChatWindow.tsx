
import * as React from 'react';
import { Send, User, Bot, Mic, MoreHorizontal, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Message } from '@/src/types';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

interface ChatWindowProps {
  messages: Message[];
  onSendMessage: (content: string) => void;
}

export function ChatWindow({ messages, onSendMessage }: ChatWindowProps) {
  const [input, setInput] = React.useState('');
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    onSendMessage(input);
    setInput('');
  };

  return (
    <div className="h-full flex flex-col flex-1 bg-background min-w-[400px]">
      <ScrollArea className="flex-1 px-6 py-8" ref={scrollRef}>
        <div className="max-w-3xl mx-auto space-y-6">
          {messages.length === 0 ? (
            <div className="h-[60vh] flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-muted-foreground" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">I am Alfred. How can I help?</h3>
                <p className="text-sm text-muted-foreground max-w-sm">
                  I can help you manage your work tasks, analyze reports, and optimize your professional workflows.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 w-full max-w-md">
                {['Submit expense report', 'Translate in Transify', 'Review personal OKR', 'Write mid-year review'].map(suggestion => (
                  <Button key={suggestion} variant="outline" className="text-xs justify-start h-auto py-3 px-4" onClick={() => onSendMessage(suggestion)}>
                    {suggestion}
                  </Button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={msg.id}
                className={cn(
                  "flex gap-4",
                  msg.role === 'user' ? "flex-row-reverse" : "flex-row"
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                  msg.role === 'user' ? "bg-muted" : "bg-primary/10"
                )}>
                  {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-primary" />}
                </div>
                <div className={cn(
                  "max-w-[80%] rounded-2xl px-4 py-3 text-sm shadow-sm",
                  msg.role === 'user' ? "bg-primary text-primary-foreground" : "bg-muted/50"
                )}>
                  {msg.content}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </ScrollArea>

      <div className="p-6 border-t shrink-0">
        <div className="max-w-3xl mx-auto relative">
          <Input 
            placeholder="Message Alfred..." 
            className="pl-6 pr-24 py-6 rounded-2xl bg-muted/50 border-none focus-visible:ring-1"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
              <Mic className="w-4 h-4" />
            </Button>
            <Button 
              size="icon" 
              className="h-8 w-8 rounded-xl" 
              onClick={handleSend}
              disabled={!input.trim()}
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <p className="text-[10px] text-center text-muted-foreground mt-3">
          Alfred can make mistakes. Check important info.
        </p>
      </div>
    </div>
  );
}
