import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Mail, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-32 pb-20 px-6 container mx-auto min-h-screen flex items-center">
      <div className="grid md:grid-cols-2 gap-16 w-full">
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-6xl md:text-8xl font-display font-black mb-8 text-transparent bg-clip-text bg-gradient-to-br from-white to-neon-purple"
          >
            LET'S<br />CONNECT
          </motion.h1>
          
          <p className="text-xl text-muted-foreground font-body mb-12 max-w-md">
            Got a crazy idea? Need a futuristic website? Or just want to talk about cyberpunk aesthetics? Drop me a line.
          </p>
          
          <div className="flex gap-6 mb-12">
            {[Twitter, Linkedin, Instagram, Mail].map((Icon, i) => (
                <motion.a 
                    key={i}
                    href="#" 
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="p-4 border border-white/20 hover:border-neon-pink hover:text-neon-pink transition-all rounded-none"
                >
                    <Icon className="w-6 h-6" />
                </motion.a>
            ))}
          </div>
          
          <div className="font-mono text-sm text-muted-foreground">
            <p>EMAIL: HELLO@SUHANI.KUMARI</p>
            <p>PHONE: +1 (555) 000-0000</p>
          </div>
        </div>
        
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
        >
            <Card className="bg-card/50 border-neon-purple/20 backdrop-blur-md p-8 rounded-none">
                <form className="space-y-6">
                    <div className="space-y-2">
                        <label className="font-mono text-sm text-neon-cyan">NAME</label>
                        <Input className="bg-black/50 border-white/10 focus:border-neon-pink rounded-none h-12 font-body text-lg" placeholder="ENTER_NAME" />
                    </div>
                    
                    <div className="space-y-2">
                        <label className="font-mono text-sm text-neon-cyan">EMAIL</label>
                        <Input className="bg-black/50 border-white/10 focus:border-neon-pink rounded-none h-12 font-body text-lg" placeholder="ENTER_EMAIL" />
                    </div>
                    
                    <div className="space-y-2">
                        <label className="font-mono text-sm text-neon-cyan">MESSAGE</label>
                        <Textarea className="bg-black/50 border-white/10 focus:border-neon-pink rounded-none min-h-[150px] font-body text-lg" placeholder="ENTER_MESSAGE" />
                    </div>
                    
                    <Button className="w-full bg-neon-purple hover:bg-neon-pink text-white font-display tracking-widest text-lg py-6 rounded-none transition-all duration-300">
                        SEND_TRANSMISSION
                    </Button>
                </form>
            </Card>
        </motion.div>
      </div>
    </div>
  );
}