import { create } from 'zustand';

interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  campaign: string;
  status: 'pending' | 'contacted' | 'responded' | 'converted';
  lastContact: string;
  phone?: string;
  notes?: string;
  createdAt: string;
}

interface UIState {
  sidebarCollapsed: boolean;
  selectedLead: Lead | null;
  leadSheetOpen: boolean;
  searchQuery: string;
  statusFilter: string;
  toggleSidebar: () => void;
  openLeadSheet: (lead: Lead) => void;
  closeLeadSheet: () => void;
  setSearchQuery: (query: string) => void;
  setStatusFilter: (status: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarCollapsed: false,
  selectedLead: null,
  leadSheetOpen: false,
  searchQuery: '',
  statusFilter: 'all',
  
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  
  openLeadSheet: (lead) => set({ selectedLead: lead, leadSheetOpen: true }),
  
  closeLeadSheet: () => set({ selectedLead: null, leadSheetOpen: false }),
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  setStatusFilter: (status) => set({ statusFilter: status }),
}));