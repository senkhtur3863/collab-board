'use client';

import { useEffect } from 'react';
import { ref, onValue, set, update, remove } from 'firebase/database';
import { database } from '@/lib/firebase';
import { useBoardStore } from '@/store/boardStore';
import { StickyNote } from '@/lib/types';

export function useRealtimeSync(boardId: string) {
    const { setNotes, addNote, updateNote, deleteNote } = useBoardStore();

    useEffect(() => {
        if (!boardId || !database) return;

        const notesRef = ref(database, `boards/${boardId}/notes`);

        // Listen for real-time changes
        const unsubscribe = onValue(notesRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                const notesArray = Object.values(data) as StickyNote[];
                setNotes(notesArray);
            } else {
                setNotes([]);
            }
        });

        return () => unsubscribe();
    }, [boardId, setNotes]);

    const syncAddNote = async (note: StickyNote) => {
        if (!database) {
            addNote(note);
            return;
        }
        const noteRef = ref(database, `boards/${boardId}/notes/${note.id}`);
        await set(noteRef, note);
    };

    const syncUpdateNote = async (id: string, updates: Partial<StickyNote>) => {
        if (!database) {
            updateNote(id, updates);
            return;
        }
        const noteRef = ref(database, `boards/${boardId}/notes/${id}`);
        await update(noteRef, { ...updates, updatedAt: Date.now() });
    };

    const syncDeleteNote = async (id: string) => {
        if (!database) {
            deleteNote(id);
            return;
        }
        const noteRef = ref(database, `boards/${boardId}/notes/${id}`);
        await remove(noteRef);
    };

    return {
        syncAddNote,
        syncUpdateNote,
        syncDeleteNote
    };
}
