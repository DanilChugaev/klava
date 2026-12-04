import { onUnmounted } from 'vue';
import type { VoiceSequence } from '../audio.ts';
import { getVoiceUrl } from '../audio.ts';

export interface VoicePlayer {
  play(sequence: VoiceSequence): void;
  stop(): void;
}

export function useVoice(): VoicePlayer {
  const audio = new Audio();
  let runId = 0;
  let cancelClip: (() => void) | undefined;

  function stop(): void {
    runId += 1;
    cancelClip?.();
    cancelClip = undefined;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
  }

  function play(sequence: VoiceSequence): void {
    stop();
    if (sequence.length === 0) return;

    const currentRun = runId;
    void playSequence(sequence, currentRun);
  }

  async function playSequence(
    sequence: VoiceSequence,
    currentRun: number,
  ): Promise<void> {
    for (const clip of sequence) {
      if (currentRun !== runId) return;

      audio.src = getVoiceUrl(clip);

      try {
        await playClip(currentRun);
      } catch {
        if (currentRun === runId) stop();
        return;
      }
    }
  }

  function playClip(currentRun: number): Promise<void> {
    return new Promise((resolve, reject) => {
      let settled = false;
      const finish = (): void => {
        if (settled) return;
        settled = true;
        cancelClip = undefined;
        audio.onended = null;
        audio.onerror = null;
        resolve();
      };
      const fail = (): void => {
        if (settled) return;
        settled = true;
        cancelClip = undefined;
        audio.onended = null;
        audio.onerror = null;
        reject(new Error('Voice clip could not be played'));
      };

      cancelClip = finish;
      audio.onended = finish;
      audio.onerror = fail;

      void audio.play().catch(fail);

      if (currentRun !== runId) finish();
    });
  }

  onUnmounted(stop);

  return { play, stop };
}
