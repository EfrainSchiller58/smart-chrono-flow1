import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useAuth } from '@/hooks/useAuth';
import { CheckCircle, Users, Shield, BarChart3, Clock, Zap } from 'lucide-react';
import { useEffect } from 'react';

export default function Landing() {
  const navigate = useNavigate();
  const { user, role } = useAuth();

  useEffect(() => {
    if (user && role) {
      navigate(`/dashboard/${role}`);
    }
  }, [user, role, navigate]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMkQzRUUiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>
          
          <div className="container relative mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-block mb-6">
                <div className="glass px-6 py-2 rounded-full text-sm text-primary font-medium">
                  ✨ Smart Attendance Management
                </div>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Welcome to{' '}
                <span className="gradient-text">AbsManager</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Smart Attendance. Clear Insights. Streamline absence management for universities and companies with powerful, intuitive tools.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  onClick={() => navigate('/login')}
                  className="bg-gradient-primary hover:opacity-90 text-lg px-8 shadow-glow-cyan"
                >
                  Get Started
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate('/login')}
                  className="text-lg px-8 border-primary/50 hover:bg-primary/10"
                >
                  Sign In
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Why Choose <span className="gradient-text">AbsManager</span>?
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Built for modern organizations with cutting-edge technology
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="glass-strong p-6 hover:shadow-glow-cyan transition-all duration-300">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Multi-Role Support</h3>
                <p className="text-muted-foreground">
                  Seamlessly manage admins, teachers, students, interns, employees, and HR staff with role-based access control.
                </p>
              </Card>

              <Card className="glass-strong p-6 hover:shadow-glow-purple transition-all duration-300">
                <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Secure & Private</h3>
                <p className="text-muted-foreground">
                  Enterprise-grade security with encrypted data, role-based permissions, and compliance-ready architecture.
                </p>
              </Card>

              <Card className="glass-strong p-6 hover:shadow-glow-cyan transition-all duration-300">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Clear Insights</h3>
                <p className="text-muted-foreground">
                  Real-time analytics and reports to help you make informed decisions about attendance patterns.
                </p>
              </Card>

              <Card className="glass-strong p-6 hover:shadow-glow-purple transition-all duration-300">
                <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Time Saving</h3>
                <p className="text-muted-foreground">
                  Automate attendance tracking and reduce manual work by up to 80% with smart automation.
                </p>
              </Card>

              <Card className="glass-strong p-6 hover:shadow-glow-cyan transition-all duration-300">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
                <p className="text-muted-foreground">
                  Built with modern technology for instant load times and responsive interactions on any device.
                </p>
              </Card>

              <Card className="glass-strong p-6 hover:shadow-glow-purple transition-all duration-300">
                <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                  <CheckCircle className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Easy to Use</h3>
                <p className="text-muted-foreground">
                  Intuitive interface designed for users of all technical levels. Get started in minutes, not hours.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <Card className="glass-strong p-12 text-center border-primary/20 shadow-glow-cyan">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Transform Your Attendance Management?
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
                Join organizations already using AbsManager to streamline their operations
              </p>
              <Button
                size="lg"
                onClick={() => navigate('/login')}
                className="bg-gradient-primary hover:opacity-90 text-lg px-12"
              >
                Start Free Trial
              </Button>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
