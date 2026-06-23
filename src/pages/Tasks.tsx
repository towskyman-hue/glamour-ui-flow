import React from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, CheckCircle2, Smartphone, Send, Globe, Layout } from 'lucide-react';
import { useAppState } from '../hooks/use-app-state';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';

const Tasks = () => {
  const { state, completeTask } = useAppState();
  const { tasks } = state;
  const [filter, setFilter] = React.useState<'All' | 'TikTok' | 'Twitter' | 'Telegram' | 'Instagram'>('All');

  const filteredTasks = filter === 'All' ? tasks : tasks.filter(t => t.platform === filter);

  const handleClaim = (taskId: string) => {
    completeTask(taskId);
    toast.success('Task submitted successfully! € amount added to your balance.');
  };

  const platformIcons: Record<string, React.ReactNode> = {
    TikTok: <Smartphone size={18} className="text-pink-500" />,
    Twitter: <Globe size={18} className="text-blue-400" />,
    Telegram: <Send size={18} className="text-blue-500" />,
    Instagram: <Layout size={18} className="text-purple-500" />,
  };

  return (
    <div className="p-6 md:p-10 space-y-8 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Social Tasks</h1>
          <p className="text-muted-foreground">Complete simple tasks and earn rewards instantly.</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="px-3 py-1">Available: {tasks.filter(t => !t.completed).length}</Badge>
          <Badge variant="outline" className="px-3 py-1">Completed: {tasks.filter(t => t.completed).length}</Badge>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input placeholder="Search tasks..." className="pl-10 h-11 rounded-xl" />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
          {(['All', 'TikTok', 'Twitter', 'Telegram', 'Instagram'] as const).map((p) => (
            <Button
              key={p}
              variant={filter === p ? 'default' : 'outline'}
              size="sm"
              className="rounded-full px-4 shrink-0"
              onClick={() => setFilter(p)}
            >
              {p}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredTasks.map((task, idx) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            className={`p-5 rounded-2xl border transition-all ${
              task.completed ? 'bg-accent/30 opacity-75' : 'bg-card hover:shadow-lg hover:border-primary/30'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl bg-accent flex items-center justify-center shrink-0`}>
                  {platformIcons[task.platform] || <Smartphone size={24} />}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-bold">{task.platform}</span>
                    <Badge variant="outline" className="text-[10px] py-0">{task.type}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground leading-snug">{task.description}</p>
                </div>
              </div>
              <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2 shrink-0 border-t sm:border-0 pt-4 sm:pt-0">
                <div className="text-right">
                  <p className="text-xs text-muted-foreground uppercase font-bold tracking-tighter">Reward</p>
                  <p className="text-xl font-black text-primary">€{task.reward.toFixed(2)}</p>
                </div>
                {task.completed ? (
                  <div className="flex items-center gap-2 text-green-500 font-bold text-sm">
                    <CheckCircle2 size={18} />
                    <span>Completed</span>
                  </div>
                ) : (
                  <Button 
                    className="rounded-full px-6 h-9" 
                    onClick={() => handleClaim(task.id)}
                  >
                    Claim Task
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredTasks.length === 0 && (
        <div className="text-center py-20 border-2 border-dashed rounded-3xl">
          <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
            <Filter className="text-muted-foreground" size={32} />
          </div>
          <h3 className="text-xl font-bold mb-1">No tasks found</h3>
          <p className="text-muted-foreground">Try changing your filters or check back later.</p>
        </div>
      )}
    </div>
  );
};

export default Tasks;
