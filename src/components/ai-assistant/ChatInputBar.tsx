"use client";

import { useRef, useEffect, useCallback } from "react";
import { Paperclip, Camera, Mic, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

interface ChatInputBarProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  onAttachImage: (file: File, previewUrl: string) => void;
  disabled?: boolean;
  imagePreview?: string | null;
  onRemoveImage?: () => void;
}

export function ChatInputBar({
  value,
  onChange,
  onSend,
  onAttachImage,
  disabled,
  imagePreview,
  onRemoveImage,
}: ChatInputBarProps) {
  const { t } = useLanguage();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const adjustHeight = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, []);

  useEffect(() => {
    adjustHeight();
  }, [value, adjustHeight]);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    onAttachImage(file, URL.createObjectURL(file));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!disabled && (value.trim() || imagePreview)) onSend();
    }
  };

  const canSend = !disabled && (value.trim().length > 0 || !!imagePreview);

  return (
    <div className="border-t border-krishi-mist bg-krishi-rice p-3 dark:border-krishi-dark-border dark:bg-krishi-dark-bg md:p-4">
      {imagePreview && (
        <div className="mb-2 flex items-center gap-2">
          <div className="relative h-16 w-16 overflow-hidden rounded-lg border border-krishi-mist dark:border-krishi-dark-border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imagePreview} alt="" className="h-full w-full object-cover" />
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onRemoveImage}
          >
            {t("assistant.removeImage")}
          </Button>
        </div>
      )}

      <div className="flex items-end gap-2">
        <div className="flex shrink-0 gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-11 w-11"
            onClick={() => fileInputRef.current?.click()}
            disabled={disabled}
            aria-label={t("assistant.attachImage")}
          >
            <Paperclip className="h-5 w-5" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-11 w-11"
            onClick={() => cameraInputRef.current?.click()}
            disabled={disabled}
            aria-label={t("assistant.takePhoto")}
          >
            <Camera className="h-5 w-5" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-11 w-11"
            disabled
            aria-label={t("assistant.voiceInput")}
            title={t("assistant.voiceComingSoon")}
          >
            <Mic className="h-5 w-5 opacity-50" />
          </Button>
        </div>

        <Textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={t("assistant.inputPlaceholder")}
          disabled={disabled}
          rows={1}
          className={cn(
            "min-h-[44px] max-h-40 flex-1 resize-none py-3",
            "focus-visible:ring-krishi-leaf"
          )}
          aria-label={t("assistant.inputPlaceholder")}
        />

        <Button
          type="button"
          size="icon"
          className="h-11 w-11 shrink-0"
          disabled={!canSend}
          onClick={onSend}
          aria-label={t("assistant.send")}
        >
          <Send className="h-5 w-5" />
        </Button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = "";
        }}
        aria-label={t("assistant.attachImage")}
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="sr-only"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = "";
        }}
        aria-label={t("assistant.takePhoto")}
      />
    </div>
  );
}
