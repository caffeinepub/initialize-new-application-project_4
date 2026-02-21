import { useState } from 'react';
import { useActor } from './hooks/useActor';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Sparkles, Zap, Heart, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from './components/ui/alert';

function App() {
  const { actor, isFetching: isActorLoading } = useActor();
  const [name, setName] = useState('');
  const [greeting, setGreeting] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGreet = async () => {
    console.log('🔵 handleGreet called');
    console.log('🔵 Actor available:', !!actor);
    console.log('🔵 Name:', name);
    console.log('🔵 Actor loading:', isActorLoading);
    
    if (!actor) {
      console.error('❌ Actor not available');
      setError('Backend connection not ready. Please wait a moment and try again.');
      return;
    }
    
    if (!name.trim()) {
      console.error('❌ Name is empty');
      setError('Please enter your name');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setGreeting('');
    
    try {
      console.log('🔵 Calling actor.greet with name:', name);
      const result = await actor.greet(name);
      console.log('✅ Greet result:', result);
      setGreeting(result);
    } catch (err) {
      console.error('❌ Error greeting:', err);
      setError(err instanceof Error ? err.message : 'Failed to connect to backend');
    } finally {
      setIsLoading(false);
      console.log('🔵 handleGreet completed');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      console.log('🔵 Enter key pressed');
      handleGreet();
    }
  };

  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'unknown-app'
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-terracotta to-terracotta-dark flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-display font-bold text-foreground">AppStarter</span>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Features
              </a>
              <a href="#demo" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Demo
              </a>
              <Button 
                variant="default" 
                size="sm" 
                className="rounded-full"
                onClick={() => {
                  console.log('🔵 Get Started button clicked');
                  document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Get Started
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-sage/5 via-background to-cream/5 pointer-events-none" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sage/10 border border-sage/20 text-sage-dark text-sm font-medium">
                <Zap className="w-4 h-4" />
                <span>Built on Internet Computer</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground leading-tight">
                Welcome to Your
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-terracotta via-terracotta-dark to-sage-dark">
                  New Application
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Start building something amazing. This is your foundation for creating beautiful, functional applications on the decentralized web.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Button 
                  size="lg" 
                  className="rounded-full px-8 group"
                  onClick={() => {
                    console.log('🔵 Start Building button clicked');
                    document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Start Building
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="rounded-full px-8"
                  onClick={() => {
                    console.log('🔵 Learn More button clicked');
                    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
                Everything You Need
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A solid foundation with modern tools and beautiful design to bring your ideas to life.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <Card className="border-2 hover:border-sage/50 transition-colors rounded-2xl">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-terracotta/20 to-terracotta/10 flex items-center justify-center mb-4">
                    <Sparkles className="w-6 h-6 text-terracotta-dark" />
                  </div>
                  <CardTitle className="text-xl font-display">Modern Design</CardTitle>
                  <CardDescription className="text-base">
                    Beautiful UI components with a warm, earthy aesthetic that stands out from the crowd.
                  </CardDescription>
                </CardHeader>
              </Card>
              
              <Card className="border-2 hover:border-sage/50 transition-colors rounded-2xl">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sage/20 to-sage/10 flex items-center justify-center mb-4">
                    <Zap className="w-6 h-6 text-sage-dark" />
                  </div>
                  <CardTitle className="text-xl font-display">Lightning Fast</CardTitle>
                  <CardDescription className="text-base">
                    Built on the Internet Computer for blazing fast performance and infinite scalability.
                  </CardDescription>
                </CardHeader>
              </Card>
              
              <Card className="border-2 hover:border-sage/50 transition-colors rounded-2xl">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cream/40 to-cream/20 flex items-center justify-center mb-4">
                    <Heart className="w-6 h-6 text-terracotta" />
                  </div>
                  <CardTitle className="text-xl font-display">Developer Friendly</CardTitle>
                  <CardDescription className="text-base">
                    Clean code, modern tooling, and best practices built in from day one.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* Demo Section */}
        <section id="demo" className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
              <Card className="border-2 rounded-3xl shadow-lg">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl md:text-3xl font-display">
                    Try the Backend Connection
                  </CardTitle>
                  <CardDescription className="text-base">
                    Test the connection to your Motoko backend by entering your name below.
                  </CardDescription>
                  
                  {/* Connection Status */}
                  <div className="pt-4">
                    {isActorLoading ? (
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted text-muted-foreground text-sm">
                        <Loader2 className="w-3 h-3 animate-spin" />
                        <span>Connecting to backend...</span>
                      </div>
                    ) : actor ? (
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sage/10 text-sage-dark text-sm">
                        <div className="w-2 h-2 rounded-full bg-sage-dark animate-pulse" />
                        <span>Backend connected</span>
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-destructive/10 text-destructive text-sm">
                        <AlertCircle className="w-3 h-3" />
                        <span>Backend not connected</span>
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <Input
                      type="text"
                      placeholder="Enter your name"
                      value={name}
                      onChange={(e) => {
                        console.log('🔵 Input changed:', e.target.value);
                        setName(e.target.value);
                        setError(null);
                      }}
                      onKeyDown={handleKeyDown}
                      className="h-12 rounded-xl text-base"
                      disabled={isLoading || isActorLoading}
                    />
                    <Button
                      onClick={(e) => {
                        console.log('🔵 Button clicked', e);
                        handleGreet();
                      }}
                      disabled={!name.trim() || isLoading || isActorLoading || !actor}
                      className="w-full h-12 rounded-xl text-base font-medium"
                      size="lg"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Greeting...
                        </>
                      ) : (
                        'Say Hello'
                      )}
                    </Button>
                  </div>
                  
                  {error && (
                    <Alert variant="destructive" className="rounded-xl">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}
                  
                  {greeting && (
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-sage/10 to-cream/10 border-2 border-sage/20">
                      <p className="text-lg font-medium text-center text-foreground">
                        {greeting}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-muted/30 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-terracotta to-terracotta-dark flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm text-muted-foreground">
                © {currentYear} AppStarter
              </span>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Built with</span>
              <Heart className="w-4 h-4 text-terracotta fill-terracotta" />
              <span>using</span>
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground hover:text-terracotta transition-colors"
              >
                caffeine.ai
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
