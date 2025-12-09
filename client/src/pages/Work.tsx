import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { ExternalLink, Github } from 'lucide-react';
import { TiltCard } from '@/components/ui/TiltCard';

const projects = [
  {
    title: "NEON_DREAM",
    category: "THREE.JS EXPERIENCE",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop",
    link: "#",
    github: "#"
  },
  {
    title: "CYBER_DASH",
    category: "SAAS DASHBOARD",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop",
    link: "#",
    github: "#"
  },
  {
    title: "GLITCH_ART",
    category: "GENERATIVE ART",
    image: "https://images.unsplash.com/photo-1515630278258-407f66498911?q=80&w=1000&auto=format&fit=crop",
    link: "#",
    github: "#"
  },
  {
    title: "VOID_COMMERCE",
    category: "E-COMMERCE",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1000&auto=format&fit=crop",
    link: "#",
    github: "#"
  }
];

export default function Work() {
  return (
    <div className="pt-32 pb-20 px-6 container mx-auto">
      <h1 className="text-6xl md:text-8xl font-display font-black mb-20 text-center glitch-text" data-text="SELECTED_WORKS">
        SELECTED_WORKS
      </h1>

      <div className="grid md:grid-cols-2 gap-12">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="perspective-1000"
          >
             {/* Simplified Tilt Effect directly here to ensure it wraps the card correctly */}
             <motion.div
                whileHover={{ scale: 1.02, rotateX: 5, rotateY: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
             >
                <Card className="group bg-transparent border-none overflow-hidden rounded-none">
                  <div className="relative aspect-[4/3] overflow-hidden mb-6 border border-white/10 group-hover:border-neon-cyan/50 transition-colors">
                    <div className="absolute inset-0 bg-neon-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                    <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    />
                    
                    <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                        <a href={project.link} className="p-3 bg-black border border-neon-cyan hover:bg-neon-cyan hover:text-black transition-colors rounded-full cursor-none">
                            <ExternalLink className="w-6 h-6" />
                        </a>
                        <a href={project.github} className="p-3 bg-black border border-neon-pink hover:bg-neon-pink hover:text-black transition-colors rounded-full cursor-none">
                            <Github className="w-6 h-6" />
                        </a>
                    </div>
                  </div>
                  
                  <CardContent className="p-0">
                    <div className="flex justify-between items-end border-b border-white/10 pb-4 group-hover:border-neon-cyan/50 transition-colors">
                        <div>
                            <h3 className="text-3xl font-display font-bold text-white mb-1 group-hover:text-neon-cyan transition-colors">{project.title}</h3>
                            <p className="font-mono text-sm text-muted-foreground">{project.category}</p>
                        </div>
                        <span className="font-mono text-neon-pink text-xl">0{index + 1}</span>
                    </div>
                  </CardContent>
                </Card>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}