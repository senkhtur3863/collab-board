import { create } from 'zustand';
import { StickyNote, Board, User, ViewState } from '@/lib/types';

interface BoardStore {
    board: Board | null;
    notes: StickyNote[];
    users: User[];
    viewState: ViewState;
    selectedNoteId: string | null;

    // Actions
    setBoard: (board: Board) => void;
    addNote: (note: StickyNote) => void;
    updateNote: (id: string, updates: Partial<StickyNote>) => void;
    deleteNote: (id: string) => void;
    setNotes: (notes: StickyNote[]) => void;
    setUsers: (users: User[]) => void;
    setViewState: (viewState: Partial<ViewState>) => void;
    setSelectedNoteId: (id: string | null) => void;
}

export const useBoardStore = create<BoardStore>((set) => ({
    board: null,
    notes: [],
    users: [],
    viewState: {
        zoom: 1,
        pan: { x: 0, y: 0 }
    },
    selectedNoteId: null,

    setBoard: (board) => set({ board }),

    addNote: (note) => set((state) => ({
        notes: [...state.notes, note]
    })),

    updateNote: (id, updates) => set((state) => ({
        notes: state.notes.map((note) =>
            note.id === id ? { ...note, ...updates, updatedAt: Date.now() } : note
        )
    })),

    deleteNote: (id) => set((state) => ({
        notes: state.notes.filter((note) => note.id !== id)
    })),

    setNotes: (notes) => set({ notes }),

    setUsers: (users) => set({ users }),

    setViewState: (viewState) => set((state) => ({
        viewState: { ...state.viewState, ...viewState }
    })),

    setSelectedNoteId: (id) => set({ selectedNoteId: id })
}));
