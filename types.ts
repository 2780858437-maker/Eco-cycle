
export interface WasteItem {
  id: string;
  name: string;
  category: 'Recyclable' | 'Hazardous' | 'Kitchen' | 'Other';
  price?: number;
  carbonReduced: number;
  imageUrl: string;
  status: 'available' | 'sold' | 'processing';
}

export enum AppTab {
  MARKETPLACE = 'marketplace',
  AI_SCANNER = 'scanner',
  DASHBOARD = 'dashboard',
  THESIS_DOC = 'thesis_doc'
}

export interface ThesisSection {
  title: string;
  content: string;
  figure?: string;
  subsections?: { title: string; content: string }[];
}
