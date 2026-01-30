export interface StickyNote {
    id: string;
    content: string;
    color: NoteColor;
    position: Position;
    size: Size;
    tags: string[];
    createdBy: string;
    createdAt: number;
    updatedAt: number;
}

export interface Position {
    x: number;
    y: number;
}

export interface Size {
    width: number;
    height: number;
}

export type NoteColor =
    | 'yellow'
    | 'pink'
    | 'blue'
    | 'green'
    | 'purple'
    | 'orange';

export interface Board {
    id: string;
    name: string;
    notes: Record<string, StickyNote>;
    templateId?: string;
    createdAt: number;
    updatedAt: number;
}

export interface User {
    id: string;
    name: string;
    color: string;
    isActive: boolean;
    lastSeen: number;
}

export interface Template {
    id: string;
    name: string;
    description: string;
    sections: TemplateSection[];
}

export interface TemplateSection {
    id: string;
    title: string;
    color: NoteColor;
    position: Position;
}

export interface ViewState {
    zoom: number;
    pan: Position;
}
