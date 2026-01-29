import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const languages = [
  { code: 'en', label: '🇺🇸 English', dir: 'ltr' },
  { code: 'zh', label: '🇨🇳 中文', dir: 'ltr' },
  { code: 'fr', label: '🇫🇷 Français', dir: 'ltr' },
  { code: 'ja', label: '🇯🇵 日本語', dir: 'ltr' },
  { code: 'ko', label: '🇰🇷 한국어', dir: 'ltr' },
  { code: 'es', label: '🇪🇸 Español', dir: 'ltr' },
  { code: 'hi', label: '🇮🇳 हिंदी', dir: 'ltr' },
  { code: 'ar', label: '🇸🇦 العربية', dir: 'rtl' },
];

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const currentLang = languages.find((l) => l.code === i18n.language) || languages[0];

  const changeLanguage = (code: string, dir: string) => {
    i18n.changeLanguage(code);
    document.documentElement.dir = dir;
    document.documentElement.lang = code;
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-2 px-3 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors text-sm font-medium">
        <Globe className="w-4 h-4" />
        <span className="hidden sm:inline">{currentLang.label}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => changeLanguage(lang.code, lang.dir)}
            className={`cursor-pointer ${i18n.language === lang.code ? 'bg-blue-50 text-blue-600' : ''}`}
          >
            <span className="mr-2">{lang.label.split(' ')[0]}</span>
            <span>{lang.label.split(' ').slice(1).join(' ')}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
