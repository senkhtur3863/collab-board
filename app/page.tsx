'use client';

import { Board } from '@/components/Board';
import { Toolbar } from '@/components/Toolbar';

export default function Home() {
  // Default board ID - in a real app, this would be dynamic
  const boardId = 'default-board';

  return (
    <main className="relative w-screen h-screen overflow-hidden">
      <Toolbar boardId={boardId} />
      <Board boardId={boardId} />
    </main>
  );
}
