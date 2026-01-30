'use client';

import { useEffect, useState, useRef } from 'react';
import { StickyNote } from './StickyNote';
import { useBoardStore } from '@/store/boardStore';
import { useRealtimeSync } from '@/hooks/useRealtimeSync';
import { usePresence } from '@/hooks/usePresence';
import { UserPresence } from './UserPresence';

interface BoardProps {
    boardId: string;
}

export function Board({ boardId }: BoardProps) {
    const { notes, selectedNoteId, viewState, setViewState, setSelectedNoteId } = useBoardStore();
    const { syncUpdateNote, syncDeleteNote } = useRealtimeSync(boardId);
    const userId = usePresence(boardId);

    // Panning state
    const [isPanning, setIsPanning] = useState(false);
    const lastMousePos = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            // Only deselect if clicking directly on the canvas background
            if ((e.target as HTMLElement).classList.contains('board-canvas')) {
                setSelectedNoteId(null);
            }
        };

        const handleGlobalMouseUp = () => {
            setIsPanning(false);
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('mouseup', handleGlobalMouseUp);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('mouseup', handleGlobalMouseUp);
        };
    }, [setSelectedNoteId]);

    const handleMouseDown = (e: React.MouseEvent) => {
        // Start panning only if clicking on the background (board-canvas)
        // and using the left mouse button
        if ((e.target as HTMLElement).classList.contains('board-canvas') && e.button === 0) {
            setIsPanning(true);
            lastMousePos.current = { x: e.clientX, y: e.clientY };
        }
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isPanning) return;

        const deltaX = e.clientX - lastMousePos.current.x;
        const deltaY = e.clientY - lastMousePos.current.y;

        // Update view state with new pan position (adjusting for zoom not needed for simple pan,
        // but if we want pan to match cursor speed exactly, we just add delta)
        setViewState({
            pan: {
                x: viewState.pan.x + deltaX / viewState.zoom,
                y: viewState.pan.y + deltaY / viewState.zoom
            }
        });

        lastMousePos.current = { x: e.clientX, y: e.clientY };
    };

    return (
        <div
            className={`relative w-screen h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 ${isPanning ? 'cursor-grabbing' : 'cursor-grab'}`}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
        >
            {/* User Presence Indicator */}
            <UserPresence />

            {/* Board Canvas */}
            <div
                className="board-canvas absolute inset-0 w-full h-full"
                style={{
                    transform: `scale(${viewState.zoom}) translate(${viewState.pan.x}px, ${viewState.pan.y}px)`,
                    transformOrigin: '0 0',
                }}
            >
                {/* Grid Background */}
                <div
                    className="absolute inset-0 opacity-40 pointer-events-none"
                    style={{
                        backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
                        backgroundSize: '24px 24px',
                        width: '10000px',
                        height: '10000px',
                        transform: 'translate(-5000px, -5000px)'
                    }}
                />

                {/* Sticky Notes */}
                {notes.map((note) => (
                    <StickyNote
                        key={note.id}
                        note={note}
                        onUpdate={syncUpdateNote}
                        onDelete={syncDeleteNote}
                        isSelected={selectedNoteId === note.id}
                        onSelect={() => setSelectedNoteId(note.id)}
                    />
                ))}
            </div>
        </div>
    );
}
