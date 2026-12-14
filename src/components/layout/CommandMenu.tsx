"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import {
  BookOpenIcon,
  CheckIcon,
  Code2Icon,
  CopyIcon,
  DownloadIcon,
  ExternalLinkIcon,
  FolderGit2Icon,
  LayersIcon,
  MailIcon,
  MenuIcon,
  SearchIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TerminalIcon,
} from "lucide-react";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { CONTACT } from "@/data/contact";

const CONTACT_EMAIL = CONTACT.email;

export function CommandMenu() {
  const t = useTranslations("Menu");
  const [open, setOpen] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const router = useRouter();

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    const handleCustomOpen = () => {
      setOpen(true);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-menu", handleCustomOpen);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-menu", handleCustomOpen);
    };
  }, []);

  const runCommand = React.useCallback((command: () => void) => {
    setOpen(false);
    command();
  }, []);

  const handleCopyEmail = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => {
        setCopied(false);
        setOpen(false);
      }, 900);
    } catch {
      setOpen(false);
    }
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("open")}
        className="group inline-flex h-9 max-lg:size-11 max-lg:justify-center items-center gap-2.5 rounded-xl border border-slate-800/90 bg-slate-900/60 px-3 text-xs text-slate-300 backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-slate-900/90 hover:text-white hover:shadow-[0_0_20px_-5px_rgba(34,211,238,0.25)] focus-visible:ring-2 focus-visible:ring-cyan-400/50 focus-visible:outline-none"
      >
        <MenuIcon className="size-5 text-cyan-400 lg:hidden" />
        <SearchIcon className="max-lg:hidden size-3.5 text-cyan-400 transition-transform group-hover:scale-105" />
        <span className="hidden font-mono sm:inline-block">{t("trigger")}</span>
        <kbd className="pointer-events-none max-lg:hidden inline-flex h-5 items-center gap-0.5 rounded border border-slate-700/80 bg-slate-950/90 px-1.5 font-mono text-xs font-medium text-cyan-300">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>

      <CommandDialog
        open={open}
        onOpenChange={(nextOpen) => setOpen(nextOpen)}
        title={t("title")}
        description={t("description")}
        className="max-w-lg border border-slate-800 bg-slate-950/95 text-slate-100 shadow-2xl shadow-black/90 backdrop-blur-xl"
      >
        <Command className="bg-transparent text-slate-100">
          <CommandInput placeholder={t("placeholder")} />
          <CommandList className="max-h-80">
            <CommandEmpty className="py-6 font-mono text-xs text-slate-400">
              {t("empty")}
            </CommandEmpty>

            <CommandGroup heading={t("sections")}>
              <CommandItem
                value={t("goPorcitechSearch")}
                onSelect={() => runCommand(() => router.push("/#porcitech"))}
              >
                <SparklesIcon className="size-4 text-cyan-400" />
                <span>{t("goPorcitech")}</span>
                <CommandShortcut>#porcitech</CommandShortcut>
              </CommandItem>
              <CommandItem
                value={t("goProjectsSearch")}
                onSelect={() => runCommand(() => router.push("/#proyectos"))}
              >
                <FolderGit2Icon className="size-4 text-indigo-400" />
                <span>{t("goProjects")}</span>
                <CommandShortcut>#proyectos</CommandShortcut>
              </CommandItem>
              <CommandItem
                value={t("goProfileSearch")}
                onSelect={() => runCommand(() => router.push("/#perfil"))}
              >
                <ShieldCheckIcon className="size-4 text-cyan-400" />
                <span>{t("goProfile")}</span>
                <CommandShortcut>#perfil</CommandShortcut>
              </CommandItem>
              <CommandItem
                value={t("goStackSearch")}
                onSelect={() => runCommand(() => router.push("/#stack"))}
              >
                <LayersIcon className="size-4 text-indigo-400" />
                <span>{t("goStack")}</span>
                <CommandShortcut>#stack</CommandShortcut>
              </CommandItem>
              <CommandItem
                value={t("goContactSearch")}
                onSelect={() => runCommand(() => router.push("/#contacto"))}
              >
                <MailIcon className="size-4 text-emerald-400" />
                <span>{t("goContact")}</span>
                <CommandShortcut>#contacto</CommandShortcut>
              </CommandItem>
            </CommandGroup>

            <CommandSeparator className="bg-slate-800/80" />

            <CommandGroup heading={t("caseStudies")}>
              <CommandItem
                value={t("casePorcitechSearch")}
                onSelect={() => runCommand(() => router.push("/proyectos/porcitech"))}
              >
                <BookOpenIcon className="size-4 text-cyan-400" />
                <span>{t("casePorcitech")}</span>
                <CommandShortcut>MDX</CommandShortcut>
              </CommandItem>
              <CommandItem
                value={t("caseDocScanSearch")}
                onSelect={() => runCommand(() => router.push("/proyectos/doc-scan"))}
              >
                <BookOpenIcon className="size-4 text-indigo-400" />
                <span>{t("caseDocScan")}</span>
                <CommandShortcut>MDX</CommandShortcut>
              </CommandItem>
              <CommandItem
                value={t("caseRagSearch")}
                onSelect={() =>
                  runCommand(() => router.push("/proyectos/portafolio-rag"))
                }
              >
                <SparklesIcon className="size-4 text-emerald-400" />
                <span>{t("caseRag")}</span>
                <CommandShortcut>MDX</CommandShortcut>
              </CommandItem>
            </CommandGroup>

            <CommandSeparator className="bg-slate-800/80" />

            <CommandGroup heading={t("actions")}>
              <CommandItem
                value={t("cvEsSearch")}
                data-track="cv-es"
                onSelect={() =>
                  runCommand(() => {
                    window.open(CONTACT.cvEs, "_blank", "noopener,noreferrer");
                  })
                }
              >
                <DownloadIcon className="size-4 text-cyan-400" />
                <span>{t("cvEs")}</span>
              </CommandItem>
              <CommandItem
                value="download resume english cv"
                data-track="cv-en"
                onSelect={() =>
                  runCommand(() => {
                    window.open(CONTACT.cvEn, "_blank", "noopener,noreferrer");
                  })
                }
              >
                <DownloadIcon className="size-4 text-cyan-400" />
                <span>Download resume (PDF, English)</span>
              </CommandItem>
              <CommandItem
                value={t("linkedinSearch")}
                data-track="linkedin"
                onSelect={() =>
                  runCommand(() => {
                    window.open(CONTACT.linkedin, "_blank", "noopener,noreferrer");
                  })
                }
              >
                <ExternalLinkIcon className="size-4 text-cyan-400" />
                <span>{t("openLinkedin")}</span>
              </CommandItem>
              <CommandItem
                value={t("apkSearch")}
                onSelect={() =>
                  runCommand(() => {
                    window.open(
                      "https://drive.google.com/drive/folders/1n1IvxP3fVUZj60PIBi_VnUuIzRq7y5DD?usp=sharing",
                      "_blank",
                      "noopener,noreferrer",
                    );
                  })
                }
              >
                <DownloadIcon className="size-4 text-cyan-400" />
                <span>{t("apk")}</span>
                <CommandShortcut>APK</CommandShortcut>
              </CommandItem>
              <CommandItem
                value={t("emailSearch")}
                onSelect={() => {
                  void handleCopyEmail();
                }}
              >
                {copied ? (
                  <CheckIcon className="size-4 text-emerald-400" />
                ) : (
                  <CopyIcon className="size-4 text-cyan-400" />
                )}
                <span>
                  {copied
                    ? t("copied")
                    : t("copy", { email: CONTACT_EMAIL })}
                </span>
                <CommandShortcut>Copy</CommandShortcut>
              </CommandItem>
              <CommandItem
                value={t("githubSearch")}
                onSelect={() =>
                  runCommand(() => {
                    window.open(
                      CONTACT.github,
                      "_blank",
                      "noopener,noreferrer",
                    );
                  })
                }
              >
                <Code2Icon className="size-4 text-cyan-400" />
                <span>{t("openGithub")}</span>
                <ExternalLinkIcon className="ml-auto size-3.5 text-slate-500" />
              </CommandItem>
              <CommandItem
                value={t("homeSearch")}
                onSelect={() => runCommand(() => router.push("/"))}
              >
                <TerminalIcon className="size-4 text-emerald-400" />
                <span>{t("home")}</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
