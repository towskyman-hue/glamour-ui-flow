import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wallet as WalletIcon, ArrowUpRight, ArrowDownRight, CreditCard, Banknote, History, Info } from 'lucide-react';
import { useAppState } from '../hooks/use-app-state';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';

const WalletPage = () => {
  const { state, withdraw } = useAppState();
  const { user, transactions } = state;
  const [withdrawAmount, setWithdrawAmount] = useState('');

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(withdrawAmount);
    if (isNaN(amount) || amount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    if (user && amount > user.balance) {
      toast.error('Insufficient balance');
      return;
    }
    if (amount < 20) {
      toast.error('Minimum withdrawal is €20.00');
      return;
    }
    withdraw(amount);
    setWithdrawAmount('');
    toast.success(`Withdrawal of €${amount.toFixed(2)} requested successfully!`);
  };

  return (
    <div className="p-6 md:p-10 space-y-8 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold">Wallet & Payouts</h1>
        <p className="text-muted-foreground">Manage your earnings and request withdrawals.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card className="bg-primary text-primary-foreground overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <WalletIcon size={120} />
            </div>
            <CardHeader>
              <CardTitle className="text-primary-foreground/80 font-medium text-sm">Available Balance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <span className="text-4xl font-black">€{user?.balance.toFixed(2)}</span>
              </div>
              <div className="flex gap-4">
                <div className="bg-white/10 rounded-lg p-3 flex-1">
                  <p className="text-[10px] uppercase font-bold opacity-60">Total Earned</p>
                  <p className="text-lg font-bold">€{(transactions.filter(t => t.amount > 0).reduce((acc, t) => acc + t.amount, 0)).toFixed(2)}</p>
                </div>
                <div className="bg-white/10 rounded-lg p-3 flex-1">
                  <p className="text-[10px] uppercase font-bold opacity-60">Withdrawn</p>
                  <p className="text-lg font-bold">€{(Math.abs(transactions.filter(t => t.amount < 0).reduce((acc, t) => acc + t.amount, 0))).toFixed(2)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Withdraw Funds</CardTitle>
              <CardDescription>Enter the amount you wish to withdraw to your bank or wallet.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleWithdraw} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount (EUR)</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-muted-foreground">€</span>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="0.00"
                      className="pl-8 h-12 rounded-xl"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                    />
                  </div>
                  <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                    <Info size={12} /> Minimum withdrawal: €20.00
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Button type="button" variant="outline" className="rounded-xl h-12 gap-2">
                    <CreditCard size={18} /> Card
                  </Button>
                  <Button type="button" variant="outline" className="rounded-xl h-12 gap-2">
                    <Banknote size={18} /> PayPal
                  </Button>
                </div>
                <Button type="submit" className="w-full h-12 rounded-xl text-base font-bold">
                  Request Payout
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Transaction History</CardTitle>
                <CardDescription>Track all your earnings and withdrawals.</CardDescription>
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <History size={16} /> Export CSV
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions.length > 0 ? (
                  transactions.map((tx) => (
                    <motion.div
                      key={tx.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center justify-between p-4 rounded-xl border hover:bg-accent/5 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${tx.amount > 0 ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                          {tx.amount > 0 ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
                        </div>
                        <div>
                          <p className="font-bold text-sm">{tx.description}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-muted-foreground">{new Date(tx.date).toLocaleDateString()}</span>
                            <span className="text-[10px] bg-accent px-1.5 py-0.5 rounded uppercase font-bold text-muted-foreground">ID: {tx.id}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-lg font-black ${tx.amount > 0 ? 'text-green-500' : 'text-red-500'}`}>
                          {tx.amount > 0 ? '+' : ''}€{Math.abs(tx.amount).toFixed(2)}
                        </p>
                        <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Completed</p>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-20">
                    <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                      <History className="text-muted-foreground" size={32} />
                    </div>
                    <h3 className="text-lg font-bold">No transactions yet</h3>
                    <p className="text-muted-foreground text-sm">Start completing tasks to see your history here.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default WalletPage;
