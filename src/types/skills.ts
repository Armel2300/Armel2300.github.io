import type { LucideIcon } from 'lucide-react';
import type { LocalizedText } from './site';

export type SkillCategoryId = 'development' | 'databases' | 'networks' | 'digital-marketing';

export interface SkillItem {
  id: string;
  name: LocalizedText;
  icon: LucideIcon;
}

export interface SkillGroup {
  id: SkillCategoryId;
  label: LocalizedText;
  icon: LucideIcon;
  items: readonly SkillItem[];
}
