import { create } from "zustand";

export type ActionModalMode = "donate" | "alliance" | "dossier" | null;

interface UiState {
  isMobileMenuOpen: boolean;
  activeProgramSlug: string | null;
  modalMode: ActionModalMode;
  openModal: (mode: Exclude<ActionModalMode, null>, programSlug?: string) => void;
  closeModal: () => void;
  setMobileMenuOpen: (open: boolean) => void;
}

export const useUiStore = create<UiState>((set) => ({
  isMobileMenuOpen: false,
  activeProgramSlug: null,
  modalMode: null,
  openModal: (mode, programSlug) =>
    set({
      modalMode: mode,
      activeProgramSlug: programSlug ?? null,
    }),
  closeModal: () =>
    set({
      modalMode: null,
      activeProgramSlug: null,
    }),
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
}));
