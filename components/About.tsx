import React from 'react';
import GlassCard from './ui/GlassCard';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="About" className="py-20 relative">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-8 text-center">About Me</h2>
        
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <GlassCard className="p-8 md:p-12" hoverEffect>
                <div className="flex flex-col gap-6 text-center md:text-left">
                    <p className="text-lg text-ink-2 leading-relaxed">
                        Senior Front-End Developer with <strong className="text-ink">around 7 years</strong> of frontend and e-commerce work (<strong className="text-ink">6+ years</strong> in production roles), specializing in <strong className="text-ink">TypeScript, React.js, Next.js, Magento 2 (Hyvä), and Shopify</strong>. I build scalable storefronts and ship products end-to-end — including <strong className="text-ink">Duehint</strong> (B2B SaaS), <strong className="text-ink">Claspwell</strong> (Magento AI), and a European B2B manufacturer Hyvä rebuild.
                    </p>
                    <p className="text-lg text-ink-2 leading-relaxed">
                        I care about performance (Core Web Vitals), SEO, and clean component architecture, and I regularly work directly with clients and stakeholders. Currently leading frontend on a European B2B manufacturer’s Magento 2 / Hyvä shop (direct freelance). Outside of coding, I’m passionate about cryptocurrency, music, and anime.
                    </p>
                </div>
            </GlassCard>
        </motion.div>
      </div>
    </section>
  )
}
export default About;