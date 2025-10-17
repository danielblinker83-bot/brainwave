class SoundService {
  private sounds: Map<string, HTMLAudioElement> = new Map();
  private enabled: boolean = true;

  constructor() {
    this.initSounds();
  }

  private initSounds() {
    // Create sounds using Web Audio API with generated tones
    this.createTone('correct', [523.25, 659.25, 783.99], 0.3); // C-E-G major chord
    this.createTone('wrong', [415.3, 392], 0.4); // G#-G descending
    this.createTone('levelup', [261.63, 329.63, 392, 523.25], 0.5); // C-E-G-C ascending
    this.createTone('badge', [523.25, 587.33, 659.25, 783.99], 0.4); // Celebration
  }

  private createTone(name: string, frequencies: number[], duration: number) {
    // Using Web Audio API to create simple tones
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;

    const audioContext = new AudioContext();
    const buffer = audioContext.createBuffer(1, audioContext.sampleRate * duration, audioContext.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < buffer.length; i++) {
      let sample = 0;
      frequencies.forEach((freq, index) => {
        const t = i / audioContext.sampleRate;
        const envelope = Math.exp(-3 * t); // Decay envelope
        sample += Math.sin(2 * Math.PI * freq * t) * envelope / frequencies.length;
      });
      data[i] = sample * 0.3; // Volume
    }

    // Store as data URL
    const blob = this.bufferToWave(buffer, audioContext.sampleRate);
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    this.sounds.set(name, audio);
  }

  private bufferToWave(buffer: AudioBuffer, sampleRate: number): Blob {
    const length = buffer.length * 2;
    const arrayBuffer = new ArrayBuffer(44 + length);
    const view = new DataView(arrayBuffer);
    const channels = buffer.numberOfChannels;
    const data = buffer.getChannelData(0);

    // WAV header
    this.writeString(view, 0, 'RIFF');
    view.setUint32(4, 36 + length, true);
    this.writeString(view, 8, 'WAVE');
    this.writeString(view, 12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, channels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, channels * 2, true);
    view.setUint16(34, 16, true);
    this.writeString(view, 36, 'data');
    view.setUint32(40, length, true);

    // Write audio data
    let offset = 44;
    for (let i = 0; i < data.length; i++) {
      const sample = Math.max(-1, Math.min(1, data[i]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7FFF, true);
      offset += 2;
    }

    return new Blob([arrayBuffer], { type: 'audio/wav' });
  }

  private writeString(view: DataView, offset: number, string: string) {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  play(soundName: 'correct' | 'wrong' | 'levelup' | 'badge') {
    if (!this.enabled) return;

    const sound = this.sounds.get(soundName);
    if (sound) {
      sound.currentTime = 0;
      sound.play().catch((e) => console.log('Sound play failed:', e));
    }
  }

  playCorrect() {
    this.play('correct');
  }

  playWrong() {
    this.play('wrong');
  }

  playLevelUp() {
    this.play('levelup');
  }

  playBadge() {
    this.play('badge');
  }
}

export const soundService = new SoundService();
