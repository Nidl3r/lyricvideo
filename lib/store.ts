import { create } from 'zustand'
import { Project, LyricLine, Style } from './types'
import { nanoid } from 'nanoid'

type State = {
  projects: Record<string, Project>
  currentId?: string
  createProject: (title: string) => string
  setCurrent: (id: string) => void
  updateAudio: (id: string, audio: Project['audio']) => void
  setLyrics: (id: string, lyrics: LyricLine[]) => void
  updateStyle: (id: string, style: Partial<Style>) => void
}

export const useStore = create<State>((set, get) => ({
  projects: {},
  currentId: undefined,
  createProject: (title) => {
    const id = (globalThis.crypto as any)?.randomUUID?.() || nanoid();
    const base: Project = {
      projectId: id,
      title,
      audio: { url: '', duration: 0 },
      lyrics: [],
      style: {
        template: 'BoldKinetic',
        fontFamily: 'League Spartan',
        primaryColor: '#FFFFFF',
        accentColor: '#00FFC6',
        stroke: false,
        shadow: true,
      }
    };
    set(s => ({ projects: { ...s.projects, [id]: base }, currentId: id }));
    if (typeof window !== 'undefined') localStorage.setItem('projects', JSON.stringify(get().projects));
    return id;
  },
  setCurrent: (id) => set({ currentId: id }),
  updateAudio: (id, audio) => set(s => ({ projects: { ...s.projects, [id]: { ...s.projects[id], audio } } })),
  setLyrics: (id, lyrics) => set(s => ({ projects: { ...s.projects, [id]: { ...s.projects[id], lyrics } } })),
  updateStyle: (id, style) => set(s => ({ projects: { ...s.projects, [id]: { ...s.projects[id], style: { ...s.projects[id].style, ...style } } } }))
}))

if (typeof window !== 'undefined') {
  const raw = localStorage.getItem('projects');
  if (raw) {
    try { useStore.setState({ projects: JSON.parse(raw) }); } catch {}
  }
}
