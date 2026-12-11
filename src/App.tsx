/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { AmbientBackground } from './components/AmbientBackground';
import { ProfileHeader } from './components/ProfileHeader';
import { ActionButtons } from './components/ActionButtons';
import { SkaleSignature } from './components/SkaleSignature';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen min-h-[100dvh] w-full overflow-x-hidden flex flex-col items-center justify-center px-4 py-8 sm:py-12">
        <AmbientBackground />

        <main className="relative z-10 w-full max-w-[480px] mx-auto flex flex-col items-center gap-7 sm:gap-8">
          <ProfileHeader />
          <ActionButtons />
          <SkaleSignature />
        </main>
      </div>
    </MotionConfig>
  );
}
