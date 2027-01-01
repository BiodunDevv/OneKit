import { type RefObject, useCallback, useEffect, useRef, useState } from 'react';

export type RecorderProblem = 'micBlocked' | 'micMissing' | 'voiceFailed';

const BARS = 32;

export function useRecorder(
  onVoice: ((recording: Blob, signal: AbortSignal) => Promise<string>) | undefined,
  onText: (text: string) => void,
  meter: RefObject<HTMLElement | null>,
) {
  const [state, setState] = useState<'idle' | 'starting' | 'recording' | 'writing'>('idle');
  const [seconds, setSeconds] = useState(0);
  const [problem, setProblem] = useState<RecorderProblem | null>(null);
  const session = useRef(0);
  const recorder = useRef<MediaRecorder | null>(null);
  const control = useRef<AbortController | null>(null);
  const release = useRef<() => void>(() => {});

  const close = useCallback(() => {
    session.current += 1;
    control.current?.abort();
    control.current = null;
    if (recorder.current?.state === 'recording') recorder.current.stop();
    recorder.current = null;
    release.current();
    release.current = () => {};
  }, []);

  useEffect(() => close, [close]);

  const start = async () => {
    if (state !== 'idle') return;
    close();
    const mine = session.current;
    setProblem(null);
    setSeconds(0);
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setProblem('micMissing');
      return;
    }
    setState('starting');
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (error) {
      if (mine !== session.current) return;
      const name = error instanceof DOMException ? error.name : '';
      setProblem(name === 'NotFoundError' ? 'micMissing' : 'micBlocked');
      setState('idle');
      return;
    }
    if (mine !== session.current) {
      for (const track of stream.getTracks()) track.stop();
      return;
    }

    const chunks: Blob[] = [];
    const tape = new MediaRecorder(stream);
    tape.ondataavailable = (event) => chunks.push(event.data);
    tape.onstop = () => {
      if (mine !== session.current) return;
      release.current();
      release.current = () => {};
      void write(new Blob(chunks, { type: tape.mimeType }), mine);
    };

    const context = new AudioContext();
    const analyser = context.createAnalyser();
    analyser.fftSize = 256;
    context.createMediaStreamSource(stream).connect(analyser);
    const wave = new Uint8Array(analyser.fftSize);
    const levels = new Array<number>(BARS).fill(0);
    let frame = 0;
    let last = 0;
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (now - last < 60) return;
      last = now;
      analyser.getByteTimeDomainData(wave);
      const loudest = wave.reduce((most, value) => Math.max(most, Math.abs(value - 128)), 0) / 128;
      levels.shift();
      levels.push(Math.min(1, loudest * 2.2));
      const bars = meter.current?.children;
      if (!bars) return;
      for (let bar = 0; bar < bars.length; bar += 1) {
        (bars[bar] as HTMLElement).style.transform = `scaleY(${0.12 + (levels[bar] ?? 0) * 0.88})`;
      }
    };
    frame = requestAnimationFrame(draw);
    const clock = setInterval(() => setSeconds((value) => value + 1), 1000);

    release.current = () => {
      cancelAnimationFrame(frame);
      clearInterval(clock);
      for (const track of stream.getTracks()) track.stop();
      void context.close();
    };
    recorder.current = tape;
    tape.start();
    setState('recording');
  };

  const write = async (recording: Blob, mine: number) => {
    setState('writing');
    const waiting = new AbortController();
    control.current = waiting;
    try {
      const text = await onVoice?.(recording, waiting.signal);
      if (mine !== session.current) return;
      if (text) onText(text);
    } catch {
      if (mine !== session.current) return;
      setProblem('voiceFailed');
    }
    setState('idle');
  };

  const finish = () => {
    if (recorder.current?.state === 'recording') recorder.current.stop();
  };

  const cancel = () => {
    close();
    setState('idle');
  };

  return { state, seconds, problem, start, finish, cancel, bars: BARS };
}
