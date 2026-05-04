import { FaGlobe } from "react-icons/fa6";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../ui/popover";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { Earth, Globe, Languages } from "lucide-react";
import { Button } from "../ui/button";

type Lang = {
  nativeName: string;
  code: string;
  flag: string;
};

const lngs: Record<string, Lang> = {
  en: { nativeName: "English", code: "en", flag: "gb" },
  ar: { nativeName: "العربية", code: "ar", flag: "sa" },
};

type Langs = "en" | "ar";

const getInitialLang = (): Langs => {
  const saved = localStorage.getItem("lang") as Langs;
  return saved ?? "en";
};

const LangSwitch = () => {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Langs>(getInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("lang", lang);
    i18n.changeLanguage(lang);
  }, [lang]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
          <Languages className="w-4 h-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-44 p-2">
        <p className="text-xs text-muted-foreground px-2 py-1 mb-1">
          {t("nav.lang.header")}
        </p>
        <div className="flex flex-col gap-0.5">
          {Object.keys(lngs).map((lng) => (
            <button
              key={lng}
              type="button"
              onClick={() => {
                i18n.changeLanguage(lng as Langs);
                setLang(lng as Langs);
                setOpen(false);
              }}
              className={cn(
                "w-full py-1.5 px-2 rounded-md flex items-center gap-3 text-sm hover:bg-muted transition-colors text-left",
                i18n.resolvedLanguage === lng && "font-medium bg-muted",
              )}
            >
              <i className={`fi fi-${lngs[lng].flag} rounded-sm`} />
              {lngs[lng].nativeName}
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default LangSwitch;
