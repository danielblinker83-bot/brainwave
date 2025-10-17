import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Squad, ChatMessage, Friend, LeaderboardEntry } from '../types/social.types';

interface SquadState {
  squads: Squad[];
  currentSquad: Squad | null;
  messages: ChatMessage[];
  friends: Friend[];
  leaderboard: LeaderboardEntry[];

  // Actions
  createSquad: (squad: Omit<Squad, 'id' | 'createdAt' | 'totalXP'>) => void;
  joinSquad: (squadId: string, userId: string, username: string) => void;
  leaveSquad: (squadId: string, userId: string) => void;
  setCurrentSquad: (squadId: string | null) => void;
  addMessage: (message: Omit<ChatMessage, 'id' | 'timestamp' | 'reactions'>) => void;
  addReaction: (messageId: string, emoji: string, userId: string, username: string) => void;
  addFriend: (friend: Friend) => void;
  removeFriend: (userId: string) => void;
  updateLeaderboard: (entries: LeaderboardEntry[]) => void;
  updateSquadXP: (squadId: string, xp: number) => void;
}

export const useSquadStore = create<SquadState>()(
  persist(
    (set, get) => ({
      squads: [],
      currentSquad: null,
      messages: [],
      friends: [],
      leaderboard: [],

      createSquad: (squadData) => {
        const newSquad: Squad = {
          ...squadData,
          id: crypto.randomUUID(),
          createdAt: Date.now(),
          totalXP: 0,
        };

        set((state) => ({
          squads: [...state.squads, newSquad],
        }));
      },

      joinSquad: (squadId, userId, username) => {
        set((state) => {
          const updatedSquads = state.squads.map((squad) => {
            if (squad.id === squadId && squad.members.length < squad.maxMembers) {
              return {
                ...squad,
                members: [
                  ...squad.members,
                  {
                    userId,
                    username,
                    avatar: '😊',
                    level: 1,
                    xp: 0,
                    joinedAt: Date.now(),
                    isAdmin: false,
                    streak: 0,
                  },
                ],
              };
            }
            return squad;
          });

          return { squads: updatedSquads };
        });
      },

      leaveSquad: (squadId, userId) => {
        set((state) => {
          const updatedSquads = state.squads.map((squad) => {
            if (squad.id === squadId) {
              return {
                ...squad,
                members: squad.members.filter((m) => m.userId !== userId),
              };
            }
            return squad;
          });

          return {
            squads: updatedSquads,
            currentSquad:
              state.currentSquad?.id === squadId ? null : state.currentSquad,
          };
        });
      },

      setCurrentSquad: (squadId) => {
        const state = get();
        const squad = squadId
          ? state.squads.find((s) => s.id === squadId) || null
          : null;
        set({ currentSquad: squad });
      },

      addMessage: (messageData) => {
        const newMessage: ChatMessage = {
          ...messageData,
          id: crypto.randomUUID(),
          timestamp: Date.now(),
          reactions: [],
        };

        set((state) => ({
          messages: [...state.messages, newMessage],
        }));
      },

      addReaction: (messageId, emoji, userId, username) => {
        set((state) => ({
          messages: state.messages.map((msg) => {
            if (msg.id === messageId) {
              const existingReaction = msg.reactions.find(
                (r) => r.userId === userId && r.emoji === emoji
              );

              if (existingReaction) {
                // Remove reaction
                return {
                  ...msg,
                  reactions: msg.reactions.filter(
                    (r) => !(r.userId === userId && r.emoji === emoji)
                  ),
                };
              } else {
                // Add reaction
                return {
                  ...msg,
                  reactions: [...msg.reactions, { emoji, userId, username }],
                };
              }
            }
            return msg;
          }),
        }));
      },

      addFriend: (friend) => {
        set((state) => {
          if (state.friends.some((f) => f.userId === friend.userId)) {
            return state;
          }
          return {
            friends: [...state.friends, friend],
          };
        });
      },

      removeFriend: (userId) => {
        set((state) => ({
          friends: state.friends.filter((f) => f.userId !== userId),
        }));
      },

      updateLeaderboard: (entries) => {
        set({ leaderboard: entries });
      },

      updateSquadXP: (squadId, xp) => {
        set((state) => ({
          squads: state.squads.map((squad) =>
            squad.id === squadId
              ? { ...squad, totalXP: squad.totalXP + xp }
              : squad
          ),
        }));
      },
    }),
    {
      name: 'brainwave-squad-storage',
    }
  )
);
