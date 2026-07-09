import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CommunityNumbers from '../components/CommunityNumbers';
import Trust from '../components/Trust';
import { lazy, Suspense } from 'react';

const VideoWall = lazy(() => import('../components/VideoWall'));
const Gallery = lazy(() => import('../components/Gallery'));
const SocialStrip = lazy(() => import('../components/SocialStrip'));
const AppComingSoon = lazy(() => import('../components/AppComingSoon'));
const CompetitionBanner = lazy(() => import('../components/CompetitionBanner'));
const JourneySection = lazy(() => import('../components/JourneySection'));
const Footer = lazy(() => import('../components/Footer'));
import { motion } from 'framer-motion';

const sectionVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } }
};

// Poetic Hindi sher fragments used as section dividers
const DIVIDERS = [
  { text: 'कुछ लफ़्ज़ होते हैं जो दिल से निकलते हैं, होंठों से नहीं', transliteration: 'Some words leave the heart, not the lips' },
  { text: 'जो लिखा वो दिल का हिस्सा था, जो बोला वो बस आवाज़', transliteration: 'What was written was a piece of the heart; what was spoken, merely sound' },
  { text: 'शाम-ए-मुशायरा — जहाँ सब एक ही ज़बान में रोते हैं', transliteration: 'An evening of mushaira — where all weep in one tongue' },
  { text: 'क़लम उठाना तो सबको आता है, दर्द को शब्द देना नहीं', transliteration: 'Anyone can pick up a pen; not everyone can give pain a word' },
  { text: 'जब मंच पर खड़े हो, तो सिर्फ़ तुम नहीं — तुम्हारी पूरी ज़िंदगी बोलती है', transliteration: 'When you stand at the stage, it\'s not just you — your whole life speaks' },
];

function SectionDivider({ idx }: { idx: number }) {
  const d = DIVIDERS[idx % DIVIDERS.length];
  return (
    <div className="flex flex-col items-center justify-center py-10 px-6 select-none pointer-events-none">
      <div className="w-24 h-px mb-6" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.25), transparent)' }} />
      <p
        className="font-gulzar text-center leading-relaxed mb-2"
        style={{ fontSize: 'clamp(14px, 1.6vw, 18px)', color: 'rgba(201,168,76,0.52)', maxWidth: 540 }}
      >
        {d.text}
      </p>
      <p
        className="font-cormorant italic text-center"
        style={{ fontSize: '12px', color: 'rgba(240,235,224,0.22)', letterSpacing: '0.04em' }}
      >
        {d.transliteration}
      </p>
      <div className="w-24 h-px mt-6" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.25), transparent)' }} />
    </div>
  );
}

export default function LandingPage({ onEnterCompetition }: { onEnterCompetition: () => void }) {
  return (
    <div style={{ backgroundColor: '#0A0A0A' }}>
      <Navbar onJoin={onEnterCompetition} />
      <Hero onEnter={onEnterCompetition} />

      <SectionDivider idx={0} />

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={sectionVariants}>
        <CommunityNumbers />
      </motion.div>

      <SectionDivider idx={1} />

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={sectionVariants}>
        <Trust />
      </motion.div>

      <SectionDivider idx={2} />

      <Suspense fallback={<div className="h-24" />}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={sectionVariants}>
          <VideoWall />
        </motion.div>

        <SectionDivider idx={3} />

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={sectionVariants}>
          <Gallery />
        </motion.div>

        <SectionDivider idx={4} />

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={sectionVariants}>
          <SocialStrip />
        </motion.div>

        <SectionDivider idx={0} />

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={sectionVariants}>
          <AppComingSoon />
        </motion.div>

        <SectionDivider idx={1} />

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={sectionVariants}>
          <CompetitionBanner onWrite={onEnterCompetition} />
        </motion.div>

        {/* Journey Section — roadmap cards, below competition */}
        <JourneySection />

        <Footer />
      </Suspense>
    </div>
  );
}
