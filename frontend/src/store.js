import { create } from 'zustand';

export const useStore = create((set) => ({
  stressLevel: 0,
  setStressLevel: (level) => set({ stressLevel: level }),
  
  isPatientView: true,
  setPatientView: (val) => set({ isPatientView: val }),

  isPlacementMode: false,
  setPlacementMode: (val) => set({ isPlacementMode: val }),

  memories: [],
  addMemory: (memory) => set((state) => ({ 
    memories: [...state.memories, { ...memory, id: Date.now() }] 
  })),
  removeMemory: (id) => set((state) => ({ 
    memories: state.memories.filter(m => m.id !== id) 
  })),
}));
