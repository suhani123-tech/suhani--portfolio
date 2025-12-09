import { Link, useLocation } from 'wouter';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [location] = useLocation();

  const links = [
    { href: '/', label: 'HOME' },
    { href: '/about', label: 'ABOUT' },
    { href: '/work', label: 'WORK' },
    { href: '/contact', label: 'CONTACT' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-center mix-blend-difference text-white">
      <Link href="/" className="text-2xl font-display font-bold tracking-widest hover:text-neon-pink transition-colors duration-300 cursor-none">
          SUHANI<span className="text-neon-cyan">.DEV</span>
      </Link>

      <ul className="flex gap-8">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="relative font-mono text-sm tracking-widest group cursor-none block">
                <span className={`relative z-10 transition-colors duration-300 ${location === link.href ? 'text-neon-pink' : 'text-white group-hover:text-neon-cyan'}`}>
                  {link.label}
                </span>
                {location === link.href && (
                  <motion.div
                    layoutId="underline"
                    className="absolute -bottom-2 left-0 w-full h-[2px] bg-neon-pink shadow-[0_0_10px_#FF00FF]"
                  />
                )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}