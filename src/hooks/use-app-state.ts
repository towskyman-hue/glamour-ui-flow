import { useState, useEffect } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  balance: number;
  referralCode: string;
  referredBy?: string;
}

export interface Task {
  id: string;
  platform: 'TikTok' | 'Twitter' | 'Telegram' | 'Instagram';
  type: 'Like' | 'Follow' | 'Share' | 'Post';
  reward: number;
  description: string;
  completed: boolean;
}

export interface Transaction {
  id: string;
  type: 'Earn' | 'Withdraw' | 'Referral';
  amount: number;
  date: string;
  description: string;
}

export interface AppState {
  user: User | null;
  tasks: Task[];
  transactions: Transaction[];
  referralsCount: number;
}

const INITIAL_TASKS: Task[] = [
  { id: '1', platform: 'TikTok', type: 'Like', reward: 0.5, description: 'Like the latest video from @glamour_official', completed: false },
  { id: '2', platform: 'Twitter', type: 'Follow', reward: 1.0, description: 'Follow Glamour Earning on Twitter', completed: false },
  { id: '3', platform: 'Telegram', type: 'Share', reward: 1.5, description: 'Share our announcement in 3 crypto groups', completed: false },
  { id: '4', platform: 'Instagram', type: 'Post', reward: 2.0, description: 'Post a story tagging @glamour_earning', completed: false },
  { id: '5', platform: 'TikTok', type: 'Follow', reward: 0.8, description: 'Follow our top influencer partner', completed: false },
];

export function useAppState() {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('glamour_app_state');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse app state', e);
      }
    }
    return {
      user: null,
      tasks: INITIAL_TASKS,
      transactions: [],
      referralsCount: 0,
    };
  });

  useEffect(() => {
    localStorage.setItem('glamour_app_state', JSON.stringify(state));
  }, [state]);

  const login = (userData: User) => {
    setState((prev) => ({ ...prev, user: userData }));
  };

  const logout = () => {
    setState((prev) => ({ ...prev, user: null }));
  };

  const completeTask = (taskId: string) => {
    setState((prev) => {
      const task = prev.tasks.find((t) => t.id === taskId);
      if (!task || task.completed) return prev;

      const newTasks = prev.tasks.map((t) =>
        t.id === taskId ? { ...t, completed: true } : t
      );

      const newTransaction: Transaction = {
        id: Math.random().toString(36).substr(2, 9),
        type: 'Earn',
        amount: task.reward,
        date: new Date().toISOString(),
        description: `Completed ${task.platform} ${task.type} task`,
      };

      return {
        ...prev,
        tasks: newTasks,
        user: prev.user ? { ...prev.user, balance: prev.user.balance + task.reward } : null,
        transactions: [newTransaction, ...prev.transactions],
      };
    });
  };

  const withdraw = (amount: number) => {
    setState((prev) => {
      if (!prev.user || prev.user.balance < amount) return prev;

      const newTransaction: Transaction = {
        id: Math.random().toString(36).substr(2, 9),
        type: 'Withdraw',
        amount: -amount,
        date: new Date().toISOString(),
        description: `Withdrawal request`,
      };

      return {
        ...prev,
        user: { ...prev.user, balance: prev.user.balance - amount },
        transactions: [newTransaction, ...prev.transactions],
      };
    });
  };

  return {
    state,
    login,
    logout,
    completeTask,
    withdraw,
  };
}
