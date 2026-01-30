import { Template } from './types';

export const templates: Template[] = [
    {
        id: 'brainstorming',
        name: 'ブレインストーミング',
        description: 'アイデア出しに最適なテンプレート',
        sections: [
            {
                id: 'ideas',
                title: 'アイデア',
                color: 'yellow',
                position: { x: 100, y: 100 }
            },
            {
                id: 'questions',
                title: '質問',
                color: 'blue',
                position: { x: 500, y: 100 }
            },
            {
                id: 'actions',
                title: 'アクション',
                color: 'green',
                position: { x: 900, y: 100 }
            }
        ]
    },
    {
        id: 'retrospective',
        name: 'レトロスペクティブ',
        description: 'チームの振り返りに使用',
        sections: [
            {
                id: 'keep',
                title: '続けること (Keep)',
                color: 'green',
                position: { x: 100, y: 100 }
            },
            {
                id: 'problem',
                title: '問題 (Problem)',
                color: 'pink',
                position: { x: 500, y: 100 }
            },
            {
                id: 'try',
                title: '試すこと (Try)',
                color: 'blue',
                position: { x: 900, y: 100 }
            }
        ]
    },
    {
        id: 'kanban',
        name: 'かんばんボード',
        description: 'タスク管理用のかんばん',
        sections: [
            {
                id: 'todo',
                title: 'ToDo',
                color: 'yellow',
                position: { x: 100, y: 100 }
            },
            {
                id: 'progress',
                title: '進行中',
                color: 'orange',
                position: { x: 500, y: 100 }
            },
            {
                id: 'done',
                title: '完了',
                color: 'green',
                position: { x: 900, y: 100 }
            }
        ]
    }
];
