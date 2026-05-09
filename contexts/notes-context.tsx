import React, { createContext, ReactNode, useContext, useState } from 'react';

export interface Note {
  id: string;
  title: string;
  description: string;
  category: string;
  status: 'pending' | 'ongoing' | 'finished';
  createdAt: string;
}

interface NotesContextType {
  notes: Note[];
  addNote: (title: string, description: string, category: string, status?: 'pending' | 'ongoing' | 'finished') => Note | null;
  updateNote: (id: string, updates: Partial<Note>) => boolean;
  deleteNote: (id: string) => boolean;
  getNoteById: (id: string) => Note | undefined;
}

const NotesContext = createContext<NotesContextType | undefined>(undefined);

export function NotesProvider({ children }: { children: ReactNode }) {
  const [notes, setNotes] = useState<Note[]>([]);

  const addNote = (title: string, description: string, category: string, status: 'pending' | 'ongoing' | 'finished' = 'pending'): Note | null => {
    try {
      if (!title.trim() || !description.trim()) {
        throw new Error('Title and description cannot be empty');
      }

      const newNote: Note = {
        id: Date.now().toString(),
        title,
        description,
        category,
        status,
        createdAt: new Date().toISOString(),
      };

      setNotes([newNote, ...notes]);
      return newNote;
    } catch (error) {
      console.error('Error adding note:', error);
      return null;
    }
  };

  const updateNote = (id: string, updates: Partial<Note>): boolean => {
    try {
      if (updates.title && !updates.title.trim()) {
        throw new Error('Title cannot be empty');
      }
      if (updates.description && !updates.description.trim()) {
        throw new Error('Description cannot be empty');
      }

      setNotes(notes.map((note) => (note.id === id ? { ...note, ...updates } : note)));
      return true;
    } catch (error) {
      console.error('Error updating note:', error);
      return false;
    }
  };

  const deleteNote = (id: string): boolean => {
    try {
      setNotes(notes.filter((note) => note.id !== id));
      return true;
    } catch (error) {
      console.error('Error deleting note:', error);
      return false;
    }
  };

  const getNoteById = (id: string): Note | undefined => {
    return notes.find((note) => note.id === id);
  };

  return (
    <NotesContext.Provider value={{ notes, addNote, updateNote, deleteNote, getNoteById }}>
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  const context = useContext(NotesContext);
  if (context === undefined) {
    throw new Error('useNotes must be used within NotesProvider');
  }
  return context;
}
