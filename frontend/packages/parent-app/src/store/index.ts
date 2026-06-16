import { create } from 'zustand'

interface Child {
  id: string
  name: string
  avatar: string
  className: string
  status: 'at-school' | 'leave' | 'left'
  joinTime: string
}

interface Parent {
  id: string
  name: string
  phone: string
  avatar: string
}

interface AppState {
  isLoggedIn: boolean
  parent: Parent | null
  child: Child | null
  unreadCount: number
  login: (phone: string, code: string) => Promise<boolean>
  bindChild: (inviteCode: string) => Promise<boolean>
  logout: () => void
  setUnreadCount: (count: number) => void
}

export const useAppStore = create<AppState>((set) => ({
  isLoggedIn: true,
  parent: {
    id: '1',
    name: '王女士',
    phone: '138****8888',
    avatar: '👩',
  },
  child: {
    id: '1',
    name: '小宝',
    avatar: '😊',
    className: '小一班',
    status: 'at-school',
    joinTime: '2024-09-01',
  },
  unreadCount: 5,
  login: async () => {
    set({ isLoggedIn: true })
    return true
  },
  bindChild: async () => {
    return true
  },
  logout: () => {
    set({ isLoggedIn: false, parent: null, child: null })
  },
  setUnreadCount: (count) => set({ unreadCount: count }),
}))
