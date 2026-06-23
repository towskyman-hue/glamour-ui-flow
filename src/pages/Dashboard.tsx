import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, CheckSquare, Wallet, ArrowUpRight, ArrowDownRight, Clock } from 'lucide-react';
import { useAppState } from '../hooks/use-app-state';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { state } = useAppState();
  const { user, transactions, referralsCount, tasks } = state;

  const pendingTasksCount = tasks.filter(t => !t.completed).length;

  const stats = [
    { label: 'Total Balance', value: `€${user?.balance.toFixed(2)}`, icon: Wallet, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Tasks Completed', value: tasks.filter(t => t.completed).length, icon: CheckSquare, color: 'text-green-500', bg: 'bg-green-500/10' },
    { label: 'Referrals', value: referralsCount, icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'Daily Earnings', value: '€4.50', icon: TrendingUp, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  ];

  return (
    <div className="p-6 md:p-10 space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Hello, {user?.name.split(' ')[0]}! 👋</h1>
        <p className="text-muted-foreground">Welcome back to your glamour dashboard.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                  </div>
                  <div className={`w-12 h-12 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
                    <stat.icon size={24} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Transactions</CardTitle>
            <Link to="/wallet">
              <Button variant="ghost" size="sm">View All</Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {transactions.length > 0 ? (
                transactions.slice(0, 5).map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between p-3 rounded-lg border bg-accent/5">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.amount > 0 ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                        {tx.amount > 0 ? <ArrowUpRight size={18} /> : <ArrowDownRight size={18} />}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{tx.description}</p>
                        <p className="text-xs text-muted-foreground">{new Date(tx.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <p className={`font-bold ${tx.amount > 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {tx.amount > 0 ? '+' : ''}€{Math.abs(tx.amount).toFixed(2)}
                    </p>
                  </div>
                ))
              ) : (
                <div className="text-center py-10">
                  <Clock className="mx-auto text-muted-foreground mb-3" size={40} />
                  <p className="text-muted-foreground">No recent transactions</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Tasks</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20">
              <h4 className="font-bold text-primary mb-1">Earning Goal</h4>
              <p className="text-xs text-muted-foreground mb-4">Complete {pendingTasksCount} more tasks to reach your daily goal of €15.</p>
              <div className="w-full h-2 bg-accent rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-500" 
                  style={{ width: `${Math.min(100, (tasks.filter(t => t.completed).length / tasks.length) * 100)}%` }}
                ></div>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-sm font-semibold">Ready to Earn?</p>
              {tasks.filter(t => !t.completed).slice(0, 3).map((task) => (
                <div key={task.id} className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-[10px] font-bold text-primary">
                      {task.platform[0]}
                    </div>
                    <div>
                      <p className="text-xs font-medium">{task.platform} {task.type}</p>
                      <p className="text-[10px] text-muted-foreground">€{task.reward.toFixed(2)}</p>
                    </div>
                  </div>
                  <Link to="/tasks">
                    <Button size="sm" variant="outline" className="h-7 px-3 text-[10px] rounded-full group-hover:bg-primary group-hover:text-primary-foreground">
                      Do Task
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
            
            <Link to="/tasks" className="block w-full">
              <Button className="w-full rounded-xl">Go to Tasks Page</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
