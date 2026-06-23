import React from 'react';
import { motion } from 'framer-motion';
import { Users, Link as LinkIcon, Copy, Share2, Award, Zap, TrendingUp, Gift } from 'lucide-react';
import { useAppState } from '../hooks/use-app-state';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { toast } from 'sonner';

const Affiliate = () => {
  const { state } = useAppState();
  const { user, referralsCount } = state;
  
  const referralLink = `https://glamour.app/join?ref=${user?.referralCode || 'GLAMOUR'}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    toast.success('Referral link copied to clipboard!');
  };

  const referralBenefits = [
    { icon: Zap, title: 'Earn 10% Commission', desc: 'Get 10% of everything your referrals earn for life.' },
    { icon: Gift, title: 'Signup Bonus', desc: 'Your friends get an instant €5.00 bonus when they join.' },
    { icon: Award, title: 'Exclusive Rewards', desc: 'Unlock premium tasks when you reach 10 active referrals.' },
  ];

  return (
    <div className="p-6 md:p-10 space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl font-bold">Affiliate Program</h1>
          <p className="text-muted-foreground">Invite friends and earn passive income together.</p>
        </div>
        <div className="bg-primary/10 border border-primary/20 p-4 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-primary-foreground">
            <Users size={24} />
          </div>
          <div>
            <p className="text-xs font-bold uppercase text-primary tracking-widest">Total Referrals</p>
            <p className="text-2xl font-black">{referralsCount}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="overflow-hidden">
            <div className="bg-gradient-to-r from-primary to-purple-600 p-8 text-primary-foreground relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-2">Share the Glamour</h3>
                <p className="opacity-90 max-w-md">The more people you invite, the more you earn. There's no limit to your affiliate earnings!</p>
              </div>
              <div className="absolute -right-10 -bottom-10 opacity-10">
                <Share2 size={200} />
              </div>
            </div>
            <CardContent className="p-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-sm font-bold">Your Unique Referral Link</p>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                      <Input 
                        readOnly 
                        value={referralLink}
                        className="pl-10 h-12 rounded-xl bg-accent/50 border-dashed"
                      />
                    </div>
                    <Button onClick={copyToClipboard} className="h-12 px-6 rounded-xl gap-2">
                      <Copy size={18} /> <span className="hidden sm:inline">Copy</span>
                    </Button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <Button variant="outline" className="rounded-full gap-2">
                    <Share2 size={16} /> Share on Twitter
                  </Button>
                  <Button variant="outline" className="rounded-full gap-2">
                    <TrendingUp size={16} /> Post on TikTok
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {referralBenefits.map((benefit, idx) => (
              <Card key={idx} className="border-none shadow-sm bg-accent/30">
                <CardContent className="pt-6">
                  <div className="w-10 h-10 rounded-lg bg-background flex items-center justify-center mb-4 text-primary">
                    <benefit.icon size={20} />
                  </div>
                  <h4 className="font-bold text-sm mb-1">{benefit.title}</h4>
                  <p className="text-xs text-muted-foreground">{benefit.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Leaderboard</CardTitle>
              <CardDescription>Top earners this week.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: 'Alex M.', earnings: '€1,240.50', rank: 1 },
                  { name: 'Sarah J.', earnings: '€980.20', rank: 2 },
                  { name: 'Michael K.', earnings: '€750.00', rank: 3 },
                  { name: 'Elena R.', earnings: '€620.45', rank: 4 },
                  { name: 'David W.', earnings: '€510.10', rank: 5 },
                ].map((item) => (
                  <div key={item.rank} className="flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors">
                    <div className="flex items-center gap-3">
                      <span className={`w-6 text-center font-bold ${item.rank <= 3 ? 'text-primary' : 'text-muted-foreground'}`}>{item.rank}</span>
                      <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-[10px] font-bold">
                        {item.name[0]}
                      </div>
                      <span className="text-sm font-medium">{item.name}</span>
                    </div>
                    <span className="text-sm font-bold">{item.earnings}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-accent/50 border-dashed">
            <CardContent className="p-6 text-center">
              <Award className="mx-auto text-primary mb-3" size={32} />
              <h4 className="font-bold mb-1">Affiliate Badge</h4>
              <p className="text-xs text-muted-foreground mb-4">You're currently a "Silver" affiliate. Invite 5 more friends to reach "Gold".</p>
              <Button variant="outline" size="sm" className="w-full rounded-xl">View Requirements</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Affiliate;
