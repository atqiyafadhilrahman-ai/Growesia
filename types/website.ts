
export type SectionType = 'hero' | 'features' | 'products' | 'gallery' | 'contact' | 'footer';

export interface Section {
  id: string;
  type: SectionType;
  content: any;
  isVisible: boolean;
}

export interface WebsiteConfig {
  id: string;
  businessName: string;
  logo?: string;
  theme: {
    primaryColor: string;
    secondaryColor: string;
    font: 'sans' | 'serif' | 'mono';
  };
  sections: Section[];
}
