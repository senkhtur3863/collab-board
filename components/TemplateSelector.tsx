'use client';

import { templates } from '@/lib/templates';
import { useRealtimeSync } from '@/hooks/useRealtimeSync';
import { generateId } from '@/lib/utils';
import { StickyNote } from '@/lib/types';

interface TemplateSelectorProps {
    boardId: string;
    onClose: () => void;
}

export function TemplateSelector({ boardId, onClose }: TemplateSelectorProps) {
    const { syncAddNote } = useRealtimeSync(boardId);

    const applyTemplate = (templateId: string) => {
        const template = templates.find(t => t.id === templateId);
        if (!template) return;

        template.sections.forEach((section) => {
            const note: StickyNote = {
                id: generateId(),
                content: section.title,
                color: section.color,
                position: section.position,
                size: { width: 300, height: 250 },
                tags: [],
                createdBy: 'system',
                createdAt: Date.now(),
                updatedAt: Date.now(),
            };
            syncAddNote(note);
        });

        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        テンプレートを選択
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 text-2xl"
                    >
                        ✕
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {templates.map((template) => (
                        <button
                            key={template.id}
                            onClick={() => applyTemplate(template.id)}
                            className="p-6 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-lg transition-all text-left group"
                        >
                            <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
                                {template.name}
                            </h3>
                            <p className="text-gray-600 text-sm mb-4">{template.description}</p>
                            <div className="flex gap-2">
                                {template.sections.map((section) => (
                                    <div
                                        key={section.id}
                                        className="w-8 h-8 rounded border-2 border-gray-300"
                                        style={{
                                            background: `linear-gradient(135deg, var(--tw-gradient-stops))`,
                                        }}
                                        title={section.title}
                                    />
                                ))}
                            </div>
                        </button>
                    ))}
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-800">
                        💡 テンプレートを選択すると、ボード上に初期配置の付箋が追加されます。
                    </p>
                </div>
            </div>
        </div>
    );
}
