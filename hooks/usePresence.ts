'use client';

import { useEffect, useState } from 'react';
import { ref, onValue, set, onDisconnect } from 'firebase/database';
import { database } from '@/lib/firebase';
import { User } from '@/lib/types';
import { generateId, generateUserColor } from '@/lib/utils';
import { useBoardStore } from '@/store/boardStore';

export function usePresence(boardId: string, userName: string = 'Anonymous') {
    const [userId] = useState(() => generateId());
    const { setUsers } = useBoardStore();

    useEffect(() => {
        if (!boardId) return;

        const userRef = ref(database, `boards/${boardId}/users/${userId}`);
        const usersRef = ref(database, `boards/${boardId}/users`);

        const user: User = {
            id: userId,
            name: userName,
            color: generateUserColor(),
            isActive: true,
            lastSeen: Date.now()
        };

        // Set user as active
        set(userRef, user);

        // Set user as inactive on disconnect
        onDisconnect(userRef).update({ isActive: false, lastSeen: Date.now() });

        // Listen for all users
        const unsubscribe = onValue(usersRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                const usersArray = Object.values(data) as User[];
                // Filter active users only
                const activeUsers = usersArray.filter(u => u.isActive);
                setUsers(activeUsers);
            } else {
                setUsers([]);
            }
        });

        // Update lastSeen periodically
        const interval = setInterval(() => {
            set(userRef, { ...user, lastSeen: Date.now() });
        }, 30000); // Every 30 seconds

        return () => {
            clearInterval(interval);
            unsubscribe();
            set(userRef, { ...user, isActive: false, lastSeen: Date.now() });
        };
    }, [boardId, userId, userName, setUsers]);

    return userId;
}
