declare module 'lucide-react' {
  import { FC, SVGProps } from 'react';
  
  export interface LucideProps extends SVGProps<SVGSVGElement> {
    size?: string | number;
    color?: string;
    strokeWidth?: string | number;
    absoluteStrokeWidth?: boolean;
  }
  
  export type LucideIcon = FC<LucideProps>;
  
  // ✅ Déclaration explicite pour Loader
  export const Loader: LucideIcon;
  
  // Autres icônes que vous utilisez
  export const Facebook: LucideIcon;
  export const Twitter: LucideIcon;
  export const Linkedin: LucideIcon;
  export const Instagram: LucideIcon;
  export const Youtube: LucideIcon;
  export const Mail: LucideIcon;
  export const Phone: LucideIcon;
  export const MapPin: LucideIcon;
  export const Code: LucideIcon;
  export const Smartphone: LucideIcon;
  export const GraduationCap: LucideIcon;
  export const BookOpen: LucideIcon;
  export const ArrowRight: LucideIcon;
  export const Play: LucideIcon;
  export const Zap: LucideIcon;
  export const Menu: LucideIcon;
  export const X: LucideIcon;
  export const ShoppingBag: LucideIcon;
  export const BarChart: LucideIcon;
  export const Users: LucideIcon;
  export const MessageSquare: LucideIcon;
  export const Package: LucideIcon;
  export const FileText: LucideIcon;
}
