import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Smartphone, Globe, Shield, Zap, Users } from 'lucide-react';
import { Button } from '../components/ui/button';

const Landing = () => {
  return (
    <div className="flex flex-col">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-background/80 backdrop-blur-md sticky top-0 z-50 border-b">
        <div className="flex items-center gap-2">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/attachments/75c58d53-d1f3-465f-a5d3-6f45f22dd64f/1782172728096_IMG-20260513-WA0054_1_.jpg" 
            alt="Logo" 
            className="w-10 h-10 object-contain rounded-lg shadow-sm bg-white"
          />
          <span className="text-xl font-bold tracking-tight text-primary">GLAMOUR</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium hover:text-primary">Features</a>
          <a href="#how-it-works" className="text-sm font-medium hover:text-primary">How it Works</a>
          <a href="#testimonials" className="text-sm font-medium hover:text-primary">Testimonials</a>
        </div>
        <Link to="/auth">
          <Button variant="outline" className="rounded-full">Sign In</Button>
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 py-20 md:py-32 overflow-hidden bg-gradient-to-b from-background to-accent/20">
        <div className="container mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
                Turn Your Social <span className="text-primary">Engagement</span> into Real Earnings
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
                The most glamorous way to earn in Euros. Complete simple social media tasks like liking, sharing, and following to grow your digital wallet.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
                <Link to="/auth">
                  <Button size="lg" className="rounded-full px-8 gap-2">
                    Start Earning Now <ArrowRight size={20} />
                  </Button>
                </Link>
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-accent flex items-center justify-center text-[10px] font-bold">
                      U{i}
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-background bg-primary flex items-center justify-center text-[10px] font-bold text-primary-foreground">
                    +2k
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">Joined by over 20,000 earners</p>
              </div>
            </motion.div>
          </div>
          <div className="flex-1 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative z-10 rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/472fa6b1-6051-4931-a2e3-28d7fe7e16a5/hero-glamour-lifestyle-f0c4d660-1782171744556.webp"
                alt="Glamour Lifestyle"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20">
                  <img src="https://storage.googleapis.com/dala-prod-public-storage/attachments/75c58d53-d1f3-465f-a5d3-6f45f22dd64f/1782172775052_IMG-20260608-WA0034_2_.jpg" alt="Asset" className="w-12 h-12 rounded-lg object-cover" />
                  <div>
                    <p className="text-white font-bold text-sm">Exclusive Access</p>
                    <p className="text-white/70 text-xs">Join our premium community</p>
                  </div>
                </div>
              </div>
            </motion.div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/30 rounded-full blur-3xl"></div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-card border-y">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Total Paid out', value: '€2.5M+' },
              { label: 'Active Users', value: '50,000+' },
              { label: 'Daily Tasks', value: '1,000+' },
              { label: 'Withdrawal Speed', value: '24h' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="text-3xl font-bold text-primary mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Why Choose <span className="text-primary">Glamour</span>?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">We provide the most seamless and rewarding platform for social media monetization.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Smartphone, title: 'User Friendly', desc: 'Sleek mobile-first interface designed for effortless navigation and task completion.' },
              { icon: Zap, title: 'Instant Earnings', desc: 'See your balance grow in real-time as you complete tasks across various platforms.' },
              { icon: Shield, title: 'Secure & Private', desc: 'Your data and earnings are protected with enterprise-grade security protocols.' },
              { icon: Globe, title: 'Global Access', desc: 'Earn from anywhere in the world. Our platform supports multiple currencies and regions.' },
              { icon: CheckCircle, title: 'Verified Tasks', desc: 'Every task is legitimate and verified to ensure fair payment for your engagement.' },
              { icon: Users, title: 'Affiliate Program', desc: 'Earn passive income by inviting your friends to join the Glamour economy.' },
            ].map((feature, idx) => (
              <div key={idx} className="bg-card p-8 rounded-3xl border hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legitimacy & Verification */}
      <section className="py-24 px-6 bg-primary/5">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">A <span className="text-primary">Trusted</span> & Verified Platform</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">We are committed to the highest standards of transparency, security, and legal compliance.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-card p-4 rounded-3xl border shadow-xl flex flex-col items-center"
            >
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/attachments/75c58d53-d1f3-465f-a5d3-6f45f22dd64f/1782172721844_IMG-20260524-WA0020_2_.jpg" 
                alt="Certificate of Incorporation" 
                className="rounded-2xl w-full h-auto mb-6 shadow-md"
              />
              <h3 className="text-xl font-bold mb-2">Registered Entity</h3>
              <p className="text-muted-foreground text-center">Official Certificate of Incorporation, verifying our status as a registered and compliant business entity.</p>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-card p-4 rounded-3xl border shadow-xl flex flex-col items-center"
            >
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/attachments/75c58d53-d1f3-465f-a5d3-6f45f22dd64f/1782172732520_IMG-20260623-WA0006.jpg" 
                alt="Glam Status Verification" 
                className="rounded-2xl w-full h-auto mb-6 shadow-md"
              />
              <h3 className="text-xl font-bold mb-2">Glam Status Verified</h3>
              <p className="text-muted-foreground text-center">Join the verified movement. Our platform is recognized for its excellence in social monetization.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 px-6 bg-accent/10">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 order-2 md:order-1">
              <img
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/472fa6b1-6051-4931-a2e3-28d7fe7e16a5/social-tasks-illustration-649b866c-1782171744255.webp"
                alt="Social Tasks"
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div className="flex-1 order-1 md:order-2">
              <h2 className="text-3xl md:text-4xl font-bold mb-8">Start earning in <span className="text-primary">3 Simple Steps</span></h2>
              <div className="space-y-8">
                {[
                  { step: '01', title: 'Create an Account', desc: 'Sign up for free and set up your glamorous profile in less than a minute.' },
                  { step: '02', title: 'Complete Tasks', desc: 'Browse through available social media tasks and complete them with one click.' },
                  { step: '03', title: 'Withdraw Funds', desc: 'Cash out your earnings directly to your preferred wallet or bank account.' },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6">
                    <span className="text-4xl font-black text-primary/20">{item.step}</span>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/auth" className="inline-block mt-10">
                <Button className="rounded-full px-8">Get Started Now</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12 px-6">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/attachments/75c58d53-d1f3-465f-a5d3-6f45f22dd64f/1782172728096_IMG-20260513-WA0054_1_.jpg" 
                alt="Logo" 
                className="w-10 h-10 object-contain rounded-lg shadow-sm bg-white"
              />
              <span className="text-xl font-bold tracking-tight text-primary">GLAMOUR</span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Empowering social media users to monetize their daily activities. Join the Glamour economy today.
            </p>
          </div>
          <div>
            <h5 className="font-bold mb-4">Quick Links</h5>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">Home</a></li>
              <li><a href="#features" className="hover:text-primary">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-primary">How it Works</a></li>
              <li><a href="/auth" className="hover:text-primary">Sign In</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-4">Legal</h5>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Glamour Earning App. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Landing;
