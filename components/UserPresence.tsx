'use client';

import { useBoardStore } from '@/store/boardStore';

export function UserPresence() {
    const { users } = useBoardStore();

    if (users.length === 0) return null;

    return (
        <div className="absolute top-4 right-4 flex items-center gap-2 bg-white bg-opacity-90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg z-50">
            <span className="text-sm font-medium text-gray-700">
                アクティブユーザー: {users.length}
            </span>
            <div className="flex -space-x-2">
                {users.map((user) => (
                    <div
                        key={user.id}
                        className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold shadow-md"
                        style={{ backgroundColor: user.color }}
                        title={user.name}
                    >
                        {user.name.charAt(0).toUpperCase()}
                    </div>
                ))}
            </div>
        </div>
    );
}
