"use client";

import { useEffect } from "react";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  Bold,
  Heading2,
  Italic,
  Link2,
  List,
  ListOrdered,
  Redo2,
  Undo2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

type BlogRichEditorProps = {
  id?: string;
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  className?: string;
};

export function normalizeBlogBody(html: string): string {
  const stripped = html
    .replace(/<p>\s*<\/p>/gi, "")
    .replace(/<br\s*\/?>/gi, "")
    .trim();
  if (!stripped) return "";
  return html.trim();
}

export function BlogRichEditor({
  id,
  value,
  onChange,
  placeholder,
  className,
}: BlogRichEditorProps) {
  const { t } = useLanguage();

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-krishi-leaf underline underline-offset-2",
        },
      }),
      Placeholder.configure({
        placeholder: placeholder ?? t("admin.blogEditorPlaceholder"),
      }),
    ],
    content: value || "",
    editorProps: {
      attributes: {
        ...(id ? { id } : {}),
        class:
          "blog-rich-editor-content min-h-[180px] px-4 py-3 outline-none focus:outline-none",
      },
    },
    onUpdate: ({ editor: ed }) => {
      onChange(ed.getHTML());
    },
  });

  useEffect(() => {
    if (!editor) return;
    const current = editor.getHTML();
    if (value !== current) {
      editor.commands.setContent(value || "", { emitUpdate: false });
    }
  }, [editor, value]);

  if (!editor) {
    return (
      <div
        className={cn(
          "min-h-[220px] animate-pulse rounded-xl border border-krishi-mist bg-krishi-mist/30",
          className,
        )}
      />
    );
  }

  const setLink = () => {
    const previous = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt(t("admin.blogEditorLinkPrompt"), previous ?? "https://");
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-krishi-mist bg-white dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
        className,
      )}
    >
      <div
        role="toolbar"
        aria-label={t("admin.blogEditorToolbar")}
        className="flex flex-wrap gap-1 border-b border-krishi-mist bg-krishi-rice/80 p-2 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/50"
      >
        <ToolbarButton
          pressed={editor.isActive("bold")}
          label={t("admin.blogEditorBold")}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          pressed={editor.isActive("italic")}
          label={t("admin.blogEditorItalic")}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          pressed={editor.isActive("heading", { level: 2 })}
          label={t("admin.blogEditorHeading")}
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        >
          <Heading2 className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          pressed={editor.isActive("bulletList")}
          label={t("admin.blogEditorBulletList")}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          pressed={editor.isActive("orderedList")}
          label={t("admin.blogEditorOrderedList")}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          pressed={editor.isActive("link")}
          label={t("admin.blogEditorLink")}
          onClick={setLink}
        >
          <Link2 className="h-4 w-4" />
        </ToolbarButton>
        <span className="mx-1 hidden h-6 w-px bg-krishi-mist sm:inline dark:bg-krishi-dark-border" />
        <ToolbarButton
          label={t("admin.blogEditorUndo")}
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
        >
          <Undo2 className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          label={t("admin.blogEditorRedo")}
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
        >
          <Redo2 className="h-4 w-4" />
        </ToolbarButton>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}

function ToolbarButton({
  children,
  label,
  onClick,
  pressed,
  disabled,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  pressed?: boolean;
  disabled?: boolean;
}) {
  return (
    <Button
      type="button"
      variant={pressed ? "secondary" : "ghost"}
      size="sm"
      className="h-9 min-h-9 w-9 min-w-9 p-0"
      aria-label={label}
      aria-pressed={pressed}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </Button>
  );
}
