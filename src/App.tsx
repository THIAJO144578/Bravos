/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { SocialProof } from './components/sections/SocialProof';
import { Problem } from './components/sections/Problem';
import { Method } from './components/sections/Method';
import { Results } from './components/sections/Results';
import { Testimonials } from './components/sections/Testimonials';
import { Guarantee } from './components/sections/Guarantee';
import { FinalCTA } from './components/sections/FinalCTA';

export default function App() {
  return (
    <main className="bg-brand-black min-h-screen text-white selection:bg-brand-red selection:text-white pb-0">
      <Navbar />
      <Hero />
      <SocialProof />
      <Problem />
      <Method />
      <Results />
      <Testimonials />
      <Guarantee />
      <FinalCTA />
    </main>
  );
}
