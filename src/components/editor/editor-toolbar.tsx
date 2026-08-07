'use client';

import { useRouter, usePathname } from "next/navigation";
import { ArrowLeft, Undo2, Redo2, Download, Upload, Settings, Palette, Save, FileSearch, Languages, FileText, SpellCheck, Share2, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useEditorStore } from '@/stores/editor-store';
import { useResumeStore } from '@/stores/resume-store';
import { useUIStore } from '@/stores/ui-store';
import { useSettingsStore } from '@/stores/settings-store';
import { LocaleSwitcher } from '@/components/layout/locale-switcher';

interface EditorToolbarProps {
  resumeId: string;
}

/**
 * EditorToolbar component/function.
 * Handles core logic or rendering for this module.
 */
export function EditorToolbar({ resumeId }: EditorToolbarProps) {
    const router = useRouter();
  const { toggleThemeEditor, showThemeEditor, undo, redo, undoStack, redoStack } = useEditorStore();
  const { isSaving, isDirty, currentResume, sections, reorderSections, save } = useResumeStore();
  const { openModal } = useUIStore();
  const autoSave = useSettingsStore((s) => s.autoSave);

  const handleUndo = () => {
    const snapshot = undo();
    if (snapshot) {
      reorderSections(snapshot.sections);
    }
  };

  const handleRedo = () => {
    const snapshot = redo();
    if (snapshot) {
      reorderSections(snapshot.sections);
    }
  };

  return (
    <div className="flex h-12 items-center justify-between gap-2 border-b bg-white px-2 sm:px-3 dark:bg-background dark:border-zinc-800">
      <div className="flex min-w-0 flex-1 items-center gap-1 sm:gap-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.push('/dashboard')}
          className="h-8 w-8 shrink-0 cursor-pointer text-zinc-600"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <Separator orientation="vertical" className="hidden h-6 sm:block" />
        <span className="min-w-0 max-w-[8rem] truncate text-sm font-medium text-zinc-900 sm:max-w-48 dark:text-zinc-100">
          {currentResume?.title || ''}
        </span>
        <span className="hidden text-xs text-zinc-400 sm:inline">
          {isSaving ? "Saving..." : isDirty ? (autoSave ? '' : "Unsaved") : "Auto-saved"
        </span>
        {!autoSave && isDirty && !isSaving && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => save()}
            className="cursor-pointer gap-1 text-brand hover:text-brand hover:bg-brand-muted"
          >
            <Save className="h-3.5 w-3.5" />
            <span className="text-xs">{"Save"}</span>
          </Button>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
        {/* Primary: undo/redo — always visible */}
        <Button
          variant="ghost"
          size="icon"
          onClick={handleUndo}
          disabled={undoStack.length === 0}
          className="h-8 w-8 cursor-pointer"
          title={"Undo"}
        >
          <Undo2 className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleRedo}
          disabled={redoStack.length === 0}
          className="h-8 w-8 cursor-pointer"
          title={"Redo"}
        >
          <Redo2 className="h-4 w-4" />
        </Button>
        <Separator orientation="vertical" className="hidden h-6 sm:block" />

        {/* Desktop: show all secondary buttons */}
        <div className="hidden items-center gap-1 md:flex">
          <Button
            data-tour="export"
            variant="ghost"
            size="sm"
            onClick={() => openModal('export')}
            className="cursor-pointer"
            title={"Export"}
          >
            <Download className="h-4 w-4" />
            <span className="ml-1 text-xs hidden sm:inline">{"Export"}</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => openModal('import')}
            className="cursor-pointer"
            title={"Import"}
          >
            <Upload className="h-4 w-4" />
            <span className="ml-1 text-xs hidden sm:inline">{"Import"}</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => openModal('share')}
            className="cursor-pointer"
            title={"Share"}
          >
            <Share2 className="h-4 w-4" />
            <span className="ml-1 text-xs hidden sm:inline">{"Share"}</span>
          </Button>
          <Separator orientation="vertical" className="h-6" />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => openModal('jd-analysis')}
            className="cursor-pointer"
            title={"JD Match"}
          >
            <FileSearch className="h-4 w-4" />
            <span className="ml-1 text-xs hidden sm:inline">{"JD Match"}</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => openModal('translate')}
            className="cursor-pointer"
            title={"Translate"}
          >
            <Languages className="h-4 w-4" />
            <span className="ml-1 text-xs hidden sm:inline">{"Translate"}</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => openModal('cover-letter')}
            className="cursor-pointer"
            title={"Cover Letter"}
          >
            <FileText className="h-4 w-4" />
            <span className="ml-1 text-xs hidden sm:inline">{"Cover Letter"}</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => openModal('grammar-check')}
            className="cursor-pointer"
            title={"Grammar"}
          >
            <SpellCheck className="h-4 w-4" />
            <span className="ml-1 text-xs hidden sm:inline">{"Grammar"}</span>
          </Button>
          <Separator orientation="vertical" className="h-6" />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => openModal('settings')}
            className="cursor-pointer"
            title={"Settings"}
          >
            <Settings className="h-4 w-4" />
          </Button>
        </div>

        {/* Mobile: "more" dropdown */}
        <div className="md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => openModal('export')}>
                <Download className="mr-2 h-4 w-4" />
                {"Export"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => openModal('import')}>
                <Upload className="mr-2 h-4 w-4" />
                {"Import"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => openModal('share')}>
                <Share2 className="mr-2 h-4 w-4" />
                {"Share"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => openModal('jd-analysis')}>
                <FileSearch className="mr-2 h-4 w-4" />
                {"JD Match"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => openModal('translate')}>
                <Languages className="mr-2 h-4 w-4" />
                {"Translate"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => openModal('cover-letter')}>
                <FileText className="mr-2 h-4 w-4" />
                {"Cover Letter"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => openModal('grammar-check')}>
                <SpellCheck className="mr-2 h-4 w-4" />
                {"Grammar"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => openModal('settings')}>
                <Settings className="mr-2 h-4 w-4" />
                {"Settings"}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Primary: theme toggle — always visible */}
        <Separator orientation="vertical" className="hidden h-6 sm:block" />
        <Button
          data-tour="theme"
          variant={showThemeEditor ? 'secondary' : 'ghost'}
          size="icon"
          onClick={toggleThemeEditor}
          className="h-8 w-8 cursor-pointer sm:w-auto sm:px-3"
          title={"Theme"}
        >
          <Palette className="h-4 w-4" />
          <span className="ml-1 hidden text-xs sm:inline">{"Theme"}</span>
        </Button>
        <Separator orientation="vertical" className="hidden h-6 sm:block" />
        <LocaleSwitcher />
      </div>
    </div>
  );
}
