'use client';

import { useState } from 'react';
import { useBoardStore } from '@/store/boardStore';
import { useRealtimeSync } from '@/hooks/useRealtimeSync';
import { generateId } from '@/lib/utils';
import { StickyNote, NoteColor } from '@/lib/types';
import { TemplateSelector } from './TemplateSelector';

interface ToolbarProps {
    boardId: string;
}

export function Toolbar({ boardId }: ToolbarProps) {
    const { viewState, setViewState } = useBoardStore();
    const { syncAddNote } = useRealtimeSync(boardId);
    const [showTemplates, setShowTemplates] = useState(false);

    const addNewNote = (color: NoteColor = 'yellow') => {
        const note: StickyNote = {
            id: generateId(),
            content: '',
            color,
            position: {
                x: Math.random() * 500 + 100,
                y: Math.random() * 300 + 100
            },
            size: { width: 250, height: 250 },
            tags: [],
            createdBy: 'user',
            createdAt: Date.now(),
            updatedAt: Date.now(),
        };
        syncAddNote(note);
    };

    const handleZoom = (delta: number) => {
        const newZoom = Math.max(0.5, Math.min(2, viewState.zoom + delta));
        setViewState({ zoom: newZoom });
    };

    const resetView = () => {
        setViewState({ zoom: 1, pan: { x: 0, y: 0 } });
    };

    return (
        <>
            <div className="absolute top-4 left-4 flex items-center gap-2 bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-xl z-50">
                {/* Logo */}
                <div className="flex items-center gap-2 pr-4 border-r border-gray-300">
                    <div className="text-2xl">📝</div>
                    <span className="font-bold text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        CollabBoard
                    </span>
                </div>

                {/* Add Note Button */}
                <button
                    onClick={() => addNewNote()}
                    className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all shadow-md hover:shadow-lg font-medium"
                >
                    ➕ 付箋を追加
                </button>

                {/* Template Button */}
                <button
                    onClick={() => setShowTemplates(true)}
                    className="px-4 py-2 bg-white border-2 border-gray-300 rounded-lg hover:border-blue-500 transition-all font-medium"
                >
                    📋 テンプレート
                </button>

                {/* Zoom Controls */}
                <div className="flex items-center gap-2 pl-4 border-l border-gray-300">
                    <button
                        onClick={() => handleZoom(-0.1)}
                        className="w-8 h-8 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors font-bold"
                    >
                        −
                    </button>
                    <span className="text-sm font-medium w-12 text-center">
                        {Math.round(viewState.zoom * 100)}%
                    </span>
                    <button
                        onClick={() => handleZoom(0.1)}
                        className="w-8 h-8 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors font-bold"
                    >
                        ＋
                    </button>
                    <button
                        onClick={resetView}
                        className="ml-2 px-3 py-1 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                    >
                        リセット
                    </button>
                </div>
            </div>

            {showTemplates && (
                <TemplateSelector
                    boardId={boardId}
                    onClose={() => setShowTemplates(false)}
                />
            )}
        </>
    );
}
