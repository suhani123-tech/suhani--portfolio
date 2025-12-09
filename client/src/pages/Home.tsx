import { motion } from 'framer-motion';
import HeroScene from '@/components/canvas/HeroScene';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';

export default function Home() {
  return (
    <div className="relative w-full h-screen overflow-hidden flex flex-col justify-center items-center">
      <HeroScene />
      
      <div className="z-10 text-center px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-neon-cyan font-mono tracking-widest mb-4"
        >
          CREATIVE DEVELOPER
        </motion.h2>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-6xl md:text-9xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-neon-pink to-neon-purple mb-8 glitch-text"
          data-text="SUHANI_KUMARI"
        >
          SUHANI_KUMARI
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-xl mx-auto text-muted-foreground font-body text-lg md:text-xl mb-12"
        >
          Building immersive digital experiences at the intersection of design, code, and chaos.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
            <Link href="/work">
                <Button 
                    size="lg" 
                    className="group bg-transparent border border-neon-pink text-neon-pink hover:bg-neon-pink hover:text-black transition-all duration-300 rounded-none px-8 py-6 text-lg tracking-widest font-display cursor-none"
                >
                    EXPLORE WORK
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
            </Link>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-10 flex flex-col gap-2 font-mono text-xs text-muted-foreground">
        <span>LOC: SAN FRANCISCO</span>
        <span>LAT: 37.7749° N</span>
        <span>LNG: 122.4194° W</span>
      </div>
    </div>
  );
}