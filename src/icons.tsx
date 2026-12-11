import {
  Landmark, BookOpen, Calculator, CalendarDays, ListChecks, Newspaper, Link2, Globe, GraduationCap,
  FileText, Users, Map as MapIcon, Phone, Mail, Video, ClipboardList, Star, type LucideIcon,
} from 'lucide-react';

// أيقونات SVG لصفحة الروابط الجامعية. المفتاح (key) بينحفظ بملف content.json من لوحة الأدمن.
export const LINK_ICONS: Record<string, { label: string; Icon: LucideIcon }> = {
  university: { label: 'الجامعة', Icon: Landmark },
  guide: { label: 'دليل / كتاب', Icon: BookOpen },
  calculator: { label: 'حاسبة', Icon: Calculator },
  calendar: { label: 'تقويم', Icon: CalendarDays },
  rating: { label: 'تقييم', Icon: ListChecks },
  news: { label: 'جريدة / أخبار', Icon: Newspaper },
  link: { label: 'رابط', Icon: Link2 },
  globe: { label: 'موقع إلكتروني', Icon: Globe },
  graduation: { label: 'تخرج / شهادات', Icon: GraduationCap },
  file: { label: 'ملف / نموذج', Icon: FileText },
  users: { label: 'أشخاص', Icon: Users },
  map: { label: 'خريطة', Icon: MapIcon },
  phone: { label: 'هاتف', Icon: Phone },
  mail: { label: 'بريد', Icon: Mail },
  video: { label: 'فيديو', Icon: Video },
  clipboard: { label: 'قائمة مهام', Icon: ClipboardList },
  star: { label: 'نجمة', Icon: Star },
};

export function iconFor(key?: string): LucideIcon {
  return (key && LINK_ICONS[key]?.Icon) || Link2;
}
