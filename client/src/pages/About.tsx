import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const skills = [
  "React", "TypeScript", "Three.js", "Next.js", "Node.js", "WebGL", "GLSL", "GSAP", "Tailwind"
];

const experience = [
  {
    role: "Senior Creative Dev",
    company: "NEON AGENCY",
    period: "2023 - PRESENT",
    description: "Leading the creative tech team to build award-winning immersive web experiences."
  },
  {
    role: "Frontend Developer",
    company: "CYBER CORP",
    period: "2021 - 2023",
    description: "Developed high-performance e-commerce platforms with complex animations."
  },
  {
    role: "UI/UX Designer",
    company: "PIXEL STUDIO",
    period: "2019 - 2021",
    description: "Designed user interfaces for mobile apps and web platforms."
  }
];

export default function About() {
  return (
    <div className="pt-32 pb-20 px-6 container mx-auto">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="grid md:grid-cols-2 gap-16 items-center mb-32"
      >
        <div className="relative group">
            <div className="absolute inset-0 bg-neon-cyan translate-x-2 translate-y-2 group-hover:translate-x-4 group-hover:translate-y-4 transition-transform duration-300 -z-10" />
            <div className="absolute inset-0 bg-neon-pink -translate-x-2 -translate-y-2 group-hover:-translate-x-4 group-hover:-translate-y-4 transition-transform duration-300 -z-10 mix-blend-screen" />
            <img 
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1000&auto=format&fit=crop" 
                alt="Profile" 
                className="w-full h-[500px] object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
            />
        </div>
        
        <div>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple">
            WHO AM I?
          </h1>
          <p className="text-xl text-muted-foreground font-body leading-relaxed mb-8">
            I'm a digital craftsman obsessed with the space between design and engineering. 
            I build digital products that look good and feel even better. My work is inspired by 
            cyberpunk aesthetics, brutalism, and high-fashion editorial design.
          </p>
          
          <div className="mb-8">
            <h3 className="font-mono text-neon-pink mb-4 text-xl">SKILLSET_</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <Badge 
                    key={skill} 
                    variant="outline" 
                    className="border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-black rounded-none px-4 py-2 font-mono"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-display font-bold mb-12 text-center text-white">EXPERIENCE_LOG</h2>
        <div className="relative border-l border-neon-purple/30 ml-4 md:ml-0 md:pl-8 space-y-12">
            {experience.map((job, index) => (
                <div key={index} className="relative pl-8 md:pl-0">
                    <div className="absolute -left-[5px] top-2 w-3 h-3 bg-neon-pink rounded-full shadow-[0_0_10px_#FF00FF]" />
                    <Card className="bg-card/50 border-white/10 hover:border-neon-cyan transition-colors duration-300 rounded-none backdrop-blur-sm">
                        <CardHeader>
                            <div className="flex justify-between items-start mb-2">
                                <CardTitle className="text-2xl font-display text-white">{job.role}</CardTitle>
                                <span className="font-mono text-neon-pink text-sm">{job.period}</span>
                            </div>
                            <h4 className="text-neon-cyan font-mono">{job.company}</h4>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground font-body text-lg">{job.description}</p>
                        </CardContent>
                    </Card>
                </div>
            ))}
        </div>
      </motion.div>
    </div>
  );
}