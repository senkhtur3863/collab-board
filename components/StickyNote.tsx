'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { StickyNote as StickyNoteType, NoteColor } from '@/lib/types';
import { cn } from '@/lib/utils';

interface StickyNoteProps {
    note: StickyNoteType;
    onUpdate: (id: string, updates: Partial<StickyNoteType>) => void;
    onDelete: (id: string) => void;
    isSelected: boolean;
    onSelect: () => void;
}

const colorClasses: Record<NoteColor, string> = {
    yellow: 'bg-gradient-to-br from-yellow-200 to-yellow-300 border-yellow-400',
    pink: 'bg-gradient-to-br from-pink-200 to-pink-300 border-pink-400',
    blue: 'bg-gradient-to-br from-blue-200 to-blue-300 border-blue-400',
    green: 'bg-gradient-to-br from-green-200 to-green-300 border-green-400',
    purple: 'bg-gradient-to-br from-purple-200 to-purple-300 border-purple-400',
    orange: 'bg-gradient-to-br from-orange-200 to-orange-300 border-orange-400',
};

export function StickyNote({ note, onUpdate, onDelete, isSelected, onSelect }: StickyNoteProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [content, setContent] = useState(note.content);
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const noteRef = useRef<HTMLDivElement>(null);

    const handleMouseDown = (e: React.MouseEvent) => {
        if (e.target instanceof HTMLTextAreaElement) return;
        setIsDragging(true);
        setDragStart({
            x: e.clientX - note.position.x,
            y: e.clientY - note.position.y
        });
        onSelect();
    };

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!isDragging) return;

            const newX = e.clientX - dragStart.x;
            const newY = e.clientY - dragStart.y;

            onUpdate(note.id, {
                position: { x: newX, y: newY }
            });
        };

        const handleMouseUp = () => {
            setIsDragging(false);
        };

        if (isDragging) {
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging, dragStart, note.id, onUpdate]);

    const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setContent(e.target.value);
    };

    const handleBlur = () => {
        setIsEditing(false);
        if (content !== note.content) {
            onUpdate(note.id, { content });
        }
    };

    const handleColorChange = (color: NoteColor) => {
        onUpdate(note.id, { color });
    };

    return (
        <motion.div
            ref={noteRef}
            className={cn(
                'absolute rounded-lg shadow-lg border-2 p-4 cursor-move transition-all',
                colorClasses[note.color],
                isSelected && 'ring-4 ring-blue-500 ring-opacity-50',
                isDragging && 'shadow-2xl scale-105 z-50'
            )}
            style={{
                left: note.position.x,
                top: note.position.y,
                width: note.size.width,
                height: note.size.height,
            }}
            onMouseDown={handleMouseDown}
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300 }}
        >
            {/* Color Picker */}
            {isSelected && (
                <div className="absolute -top-10 left-0 flex gap-1 bg-white rounded-lg shadow-lg p-2">
                    {Object.keys(colorClasses).map((color) => (
                        <button
                            key={color}
                            className={cn(
                                'w-6 h-6 rounded-full border-2 hover:scale-110 transition-transform',
                                colorClasses[color as NoteColor]
                            )}
                            onClick={() => handleColorChange(color as NoteColor)}
                        />
                    ))}
                    <button
                        onClick={() => onDelete(note.id)}
                        className="ml-2 px-3 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                    >
                        🗑️
                    </button>
                </div>
            )}

            {/* Content */}
            <textarea
                className="w-full h-full bg-transparent resize-none outline-none font-handwriting text-lg leading-tight text-gray-800 placeholder-gray-500/70"
                value={content}
                onChange={handleContentChange}
                onFocus={() => setIsEditing(true)}
                onBlur={handleBlur}
                placeholder="Write something..."
            />

            {/* Tags */}
            {note.tags.length > 0 && (
                <div className="absolute bottom-2 left-2 flex gap-1 flex-wrap">
                    {note.tags.map((tag, index) => (
                        <span
                            key={index}
                            className="px-2 py-0.5 bg-white/50 rounded-full text-xs font-handwriting text-gray-700"
                        >
                            #{tag}
                        </span>
                    ))}
                </div>
            )}
        </motion.div>
    );
}
