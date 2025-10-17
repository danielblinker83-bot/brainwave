import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  theme: 'dark' | 'light';
  soundEnabled: boolean;
  notificationsEnabled: boolean;
  studyReminders: boolean;
  reminderTime: string; // HH:MM format
  vibrationEnabled: boolean;
  language: 'nl' | 'en';

  // Actions
  setTheme: (theme: 'dark' | 'light') => void;
  toggleSound: () => void;
  toggleNotifications: () => void;
  toggleStudyReminders: () => void;
  setReminderTime: (time: string) => void;
  toggleVibration: () => void;
  setLanguage: (language: 'nl' | 'en') => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'dark',
      soundEnabled: true,
      notificationsEnabled: true,
      studyReminders: true,
      reminderTime: '19:00',
      vibrationEnabled: true,
      language: 'nl',

      setTheme: (theme) => {
        set({ theme });
        if (theme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },

      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
      toggleNotifications: () =>
        set((state) => ({ notificationsEnabled: !state.notificationsEnabled })),
      toggleStudyReminders: () =>
        set((state) => ({ studyReminders: !state.studyReminders })),
      setReminderTime: (time) => set({ reminderTime: time }),
      toggleVibration: () =>
        set((state) => ({ vibrationEnabled: !state.vibrationEnabled })),
      setLanguage: (language) => set({ language }),
    }),
    {
      name: 'brainwave-settings-storage',
    }
  )
);
