import { Switch, Route, useLocation } from "wouter";
import { AnimatePresence } from 'framer-motion';

import Home from "@/pages/Home";
import About from "@/pages/About";
import Work from "@/pages/Work";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";
import Navbar from "@/components/layout/Navbar";
import CustomCursor from "@/components/ui/CustomCursor";
import SmoothScroll from "@/components/ui/SmoothScroll";
import PageTransition from "@/components/layout/PageTransition";
import { Toaster } from "@/components/ui/toaster";

function App() {
  const [location] = useLocation();

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-neon-pink selection:text-white">
        <CustomCursor />
        <Navbar />
        
        <AnimatePresence mode="wait">
          <PageTransition key={location}>
            <Switch location={location}>
              <Route path="/" component={Home} />
              <Route path="/about" component={About} />
              <Route path="/work" component={Work} />
              <Route path="/contact" component={Contact} />
              <Route component={NotFound} />
            </Switch>
          </PageTransition>
        </AnimatePresence>
        
        <Toaster />
      </div>
    </SmoothScroll>
  );
}

export default App;