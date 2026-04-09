import * as React from 'react';
import { Sidebar } from './components/Sidebar';
import { FileExplorer } from './components/FileExplorer';
import { ChatWindow } from './components/ChatWindow';
import { SkillsPanel } from './components/SkillsPanel';
import { Task, FileItem, Message, Skill } from './types';
import { TooltipProvider } from '@/components/ui/tooltip';
import { KanbanBoard } from './components/KanbanBoard';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';

const MOCK_TASKS: Task[] = [
  { id: '1', title: 'Submit Q1 Expense Report', status: 'running', description: 'Categorizing receipts and calculating mileage for the last quarter.' },
  { id: '2', title: 'Translate Marketing Deck', status: 'completed', description: 'Used Transify to translate the Q2 strategy deck into Japanese and French.' },
  { id: '3', title: 'Review Personal OKRs', status: 'pending', description: 'Analyzing progress on professional development goals for the mid-year check-in.' },
  { id: '4', title: 'Write Mid-Year Performance Review', status: 'pending', description: 'Drafting self-assessment and gathering peer feedback for the review cycle.' },
];

const MOCK_FILES: FileItem[] = [
  {
    id: 'root',
    name: 'Work Workspace',
    type: 'folder',
    status: 'original',
    children: [
      {
        id: 'expenses',
        name: 'Q1 Expenses',
        type: 'folder',
        status: 'original',
        children: [
          { id: 'f1', name: 'receipts_compiled.pdf', type: 'file', size: '2.4 MB', status: 'new' },
          { id: 'f2', name: 'expense_policy.pdf', type: 'file', size: '1.1 MB', status: 'original' },
          { id: 'f3', name: 'report_draft.xlsx', type: 'file', size: '45 KB', status: 'modified' },
        ]
      },
      { id: 'f4', name: 'okr_tracking.gsheet', type: 'file', size: '12 KB', status: 'modified' },
      { id: 'f5', name: 'performance_review_template.docx', type: 'file', size: '28 KB', status: 'original' },
    ]
  }
];

const MOCK_SKILLS: Skill[] = [
  { id: 's1', name: 'expense-auditor', description: 'Validates receipts against company policy and auto-categorizes line items.', isPersonal: false },
  { id: 's2', name: 'transify-bridge', description: 'Direct integration with Transify API for high-fidelity document translation.', isPersonal: false },
  { id: 's3', name: 'okr-analyzer', description: 'Analyzes qualitative progress and suggests quantitative metrics for OKRs.', isPersonal: true },
];

export default function App() {
  const [tasks, setTasks] = React.useState<Task[]>(MOCK_TASKS);
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [files, setFiles] = React.useState<FileItem[]>(MOCK_FILES);
  const [skills, setSkills] = React.useState<Skill[]>(MOCK_SKILLS);
  const [viewMode, setViewMode] = React.useState<'list' | 'kanban'>('list');
  const [selectedTaskId, setSelectedTaskId] = React.useState<string | null>(null);

  const handleSendMessage = (content: string) => {
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, userMsg]);

    // Simulate AI response
    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `I am Alfred. I've started working on your request: "${content}". I'll update your files as I progress.`,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMsg]);
    }, 1000);
  };

  const handleAddTask = () => {
    setMessages([]);
    setSelectedTaskId(null);
    setViewMode('list');
  };

  const handleSelectTask = (taskId: string) => {
    setSelectedTaskId(taskId);
    setViewMode('list');
  };

  const handleSelectFolder = () => {
    console.log('Selecting folder...');
  };

  return (
    <TooltipProvider>
      <div className="flex h-screen w-full bg-background overflow-hidden text-foreground antialiased">
        {/* Left Sidebar: Task List */}
        <Sidebar 
          tasks={tasks} 
          onAddTask={handleAddTask} 
          viewMode={viewMode}
          setViewMode={setViewMode}
          onSelectTask={handleSelectTask}
          selectedTaskId={selectedTaskId}
        />

        {/* Main Content Area */}
        <main className="flex flex-1 overflow-hidden">
          {viewMode === 'kanban' ? (
            <KanbanBoard tasks={tasks} onSelectTask={handleSelectTask} />
          ) : (
            <div className="flex flex-1 overflow-hidden">
              {/* Center: Chat Window (Widest) */}
              <ChatWindow messages={messages} onSendMessage={handleSendMessage} />

              {/* Right: Workspace & Skills Panel (Resizable) */}
              <div className="w-80 border-l bg-muted/5 flex flex-col shrink-0">
                <PanelGroup direction="vertical">
                  <Panel defaultSize={50} minSize={20}>
                    <FileExplorer files={files} onSelectFolder={handleSelectFolder} />
                  </Panel>
                  <PanelResizeHandle className="h-1.5 w-full bg-muted/30 hover:bg-primary/20 transition-colors cursor-row-resize flex items-center justify-center">
                    <div className="w-8 h-0.5 rounded-full bg-muted-foreground/20" />
                  </PanelResizeHandle>
                  <Panel defaultSize={50} minSize={20}>
                    <SkillsPanel skills={skills} />
                  </Panel>
                </PanelGroup>
              </div>
            </div>
          )}
        </main>
      </div>
    </TooltipProvider>
  );
}
