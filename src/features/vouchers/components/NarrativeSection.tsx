"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  ChevronDown,
  Eye,
  FileCheck2,
  Globe,
  Heart,
  HeartHandshake,
  Instagram,
  Mail,
  MessageCircle,
  PenLine,
  Quote,
  Receipt,
  Scale,
  ShieldCheck,
  Store,
  Target,
  TrendingUp,
  Users,
  Video,
  type LucideIcon,
} from "lucide-react";
import ButtonGeneric from "@/components/button/ButtonGeneric";
import { useUiStore } from "@/stores/ui.store";
import type { SectionBlock, SectionBlockItem, VoucherProgram } from "@/types";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  Target,
  Eye,
  Heart,
  ShieldCheck,
  Globe,
  HeartHandshake,
  Users,
  Scale,
  CheckCircle2,
  FileCheck2,
  Receipt,
  TrendingUp,
  Store,
  Camera,
  MessageCircle,
  Video,
  PenLine,
  Mail,
  Instagram,
};

function SectionIcon({ name, className }: { name?: string; className?: string }) {
  const IconComponent = (name && ICONS[name]) || Heart;
  return <IconComponent className={className} />;
}

interface NarrativeSectionProps {
  program: VoucherProgram;
  isFirst?: boolean;
  nextSectionId?: string;
}

export function NarrativeSection({ program }: NarrativeSectionProps) {
  const { openModal } = useUiStore();
  const [openFaq, setOpenFaq] = useState<number>(-1);

  const isDark = program.theme === "dark";
  const blocks = program.blocks ?? [];

  const textMuted = isDark ? "text-white/70" : "text-[#5c5e62]";
  const cardBorder = isDark
    ? "border border-white/10 bg-white/[0.05]"
    : "border border-black/[0.06] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]";
  const divider = isDark ? "divide-white/10" : "divide-black/[0.07]";
  const primaryMode = program.slug === "empresas-aliadas" ? "alliance" : "donate";

  const renderHeading = (block: SectionBlock) => (
    <div className="max-w-3xl">
      {block.eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#3e6ae1]">
          {block.eyebrow}
        </p>
      )}
      {block.title && (
        <h3 className="mt-2.5 text-2xl font-semibold tracking-tight sm:text-3xl">
          {block.title}
        </h3>
      )}
      {block.description && (
        <p className={cn("mt-3 text-sm leading-relaxed sm:text-base", textMuted)}>
          {block.description}
        </p>
      )}
    </div>
  );

  const renderNote = (note?: string) =>
    note ? (
      <p
        className={cn(
          "mt-5 rounded-xl border-l-4 border-[#3e6ae1] p-4 text-xs leading-relaxed sm:text-sm",
          isDark ? "bg-white/[0.05] text-white/75" : "bg-[#eef2fd] text-[#4a4d52]"
        )}
      >
        {note}
      </p>
    ) : null;

  const gridCols = (count: number) =>
    count >= 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : count === 3
        ? "sm:grid-cols-3"
        : "sm:grid-cols-2";

  const renderIconCard = (item: SectionBlockItem) => (
    <div key={item.id ?? item.name} className={cn("rounded-2xl p-6", cardBorder)}>
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#3e6ae1]/10 text-[#3e6ae1]">
        <SectionIcon name={item.icon} className="h-5 w-5" />
      </span>
      {item.name && <h4 className="mt-4 text-base font-semibold">{item.name}</h4>}
      {item.description && (
        <p className={cn("mt-2 text-sm leading-relaxed", textMuted)}>{item.description}</p>
      )}
      {item.value && (
        <p className="mt-2 text-sm font-semibold text-[#3e6ae1]">{item.value}</p>
      )}
    </div>
  );

  const renderImageCard = (item: SectionBlockItem) => (
    <article
      key={item.id ?? item.name}
      className={cn("group overflow-hidden rounded-2xl", cardBorder)}
    >
      {item.imageUrl && (
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={item.imageUrl}
            alt={item.name || ""}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {item.value && (
            <span className="absolute left-3 top-3 rounded-full bg-[#3e6ae1] px-3 py-1 text-[0.7rem] font-semibold text-white shadow-lg">
              {item.value}
            </span>
          )}
        </div>
      )}
      <div className="p-5">
        {item.label && (
          <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-[#3e6ae1]">
            {item.label}
          </p>
        )}
        {item.name && <h4 className="mt-1 text-base font-semibold">{item.name}</h4>}
        {item.description && (
          <p className={cn("mt-2 text-sm leading-relaxed", textMuted)}>{item.description}</p>
        )}
      </div>
    </article>
  );

  const renderBlock = (block: SectionBlock) => {
    const items = block.items ?? [];

    switch (block.type) {
      case "narrative":
        return (
          <div key={block.title} className="space-y-5">
            {renderHeading(block)}
            <div className="grid gap-8 lg:grid-cols-5">
              <div className="space-y-4 lg:col-span-3">
                {items.map((item, index) => (
                  <p
                    key={item.id ?? index}
                    className={cn("text-sm leading-relaxed sm:text-base", textMuted)}
                  >
                    {item.description}
                  </p>
                ))}
              </div>
              {block.quote && (
                <blockquote
                  className={cn(
                    "flex flex-col justify-center rounded-2xl border-l-4 border-[#3e6ae1] p-6 lg:col-span-2",
                    isDark ? "bg-white/[0.05]" : "bg-[#eef2fd]"
                  )}
                >
                  <Quote className="h-6 w-6 text-[#3e6ae1]" />
                  <p className="mt-3 text-base font-medium italic leading-relaxed">
                    {block.quote}
                  </p>
                </blockquote>
              )}
            </div>
          </div>
        );

      case "cards":
        return (
          <div key={block.title} className="space-y-6">
            {renderHeading(block)}
            <div className={cn("grid gap-5", gridCols(items.length))}>
              {items.map((item) =>
                item.imageUrl ? renderImageCard(item) : renderIconCard(item)
              )}
            </div>
            {renderNote(block.note)}
          </div>
        );

      case "catalog":
        return (
          <div key={block.title} className="space-y-6">
            {renderHeading(block)}
            {block.tags && block.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {block.tags.map((tag) => (
                  <span
                    key={tag}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 text-xs font-medium",
                      isDark
                        ? "border border-white/15 bg-white/[0.06] text-white/85"
                        : "border border-black/[0.08] bg-white text-[#3f4247]"
                    )}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map(renderImageCard)}
            </div>
            {renderNote(block.note)}
          </div>
        );

      case "steps":
        return (
          <div key={block.title} className="space-y-6">
            {renderHeading(block)}
            <div className={cn("grid gap-5", gridCols(items.length))}>
              {items.map((item, index) => (
                <div key={item.id ?? index} className={cn("rounded-2xl p-6", cardBorder)}>
                  <span className="text-3xl font-black leading-none text-[#3e6ae1]/35">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.name && <h4 className="mt-3 text-base font-semibold">{item.name}</h4>}
                  {item.description && (
                    <p className={cn("mt-2 text-sm leading-relaxed", textMuted)}>
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
            {renderNote(block.note)}
          </div>
        );

      case "roadmap":
        return (
          <div key={block.title} className="space-y-6">
            {renderHeading(block)}
            <ol className="ml-4 space-y-8 border-l-2 border-[#3e6ae1]/25 pl-8">
              {items.map((item, index) => (
                <li key={item.id ?? index} className="relative">
                  <span className="absolute -left-[2.9rem] flex h-9 w-9 items-center justify-center rounded-full bg-[#3e6ae1] text-xs font-bold text-white shadow-md">
                    {item.label ?? String(index + 1).padStart(2, "0")}
                  </span>
                  {item.name && (
                    <h4 className="text-base font-semibold sm:text-lg">{item.name}</h4>
                  )}
                  {item.description && (
                    <p className={cn("mt-1.5 text-sm leading-relaxed", textMuted)}>
                      {item.description}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </div>
        );

      case "stats":
        return (
          <div key={block.title} className="space-y-6">
            {renderHeading(block)}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item, index) => (
                <div key={item.id ?? index} className={cn("rounded-2xl p-6", cardBorder)}>
                  <p className="text-3xl font-bold text-[#3e6ae1]">{item.value}</p>
                  <p className={cn("mt-1.5 text-sm", textMuted)}>{item.label}</p>
                </div>
              ))}
            </div>
            {renderNote(block.note)}
          </div>
        );

      case "faq":
        return (
          <div key={block.title} className="space-y-6">
            {renderHeading(block)}
            <div className={cn("mx-auto max-w-3xl divide-y overflow-hidden rounded-2xl", divider, cardBorder)}>
              {items.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={item.id ?? index}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-sm font-medium sm:text-base">{item.name}</span>
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 shrink-0 text-[#3e6ae1] transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                      />
                    </button>
                    {isOpen && (
                      <p className={cn("px-5 pb-5 text-sm leading-relaxed", textMuted)}>
                        {item.description}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );

      case "contact":
        return (
          <div key={block.title} className="space-y-6">
            {renderHeading(block)}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((item, index) => (
                <div
                  key={item.id ?? index}
                  className={cn("rounded-2xl p-6 text-center", cardBorder)}
                >
                  <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#3e6ae1]/10 text-[#3e6ae1]">
                    <SectionIcon name={item.icon} className="h-5 w-5" />
                  </span>
                  {item.name && (
                    <p className={cn("mt-3 text-[0.7rem] uppercase tracking-wider", textMuted)}>
                      {item.name}
                    </p>
                  )}
                  {item.value && <p className="mt-1 text-sm font-semibold">{item.value}</p>}
                </div>
              ))}
            </div>
            {renderNote(block.note)}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section
      id={program.slug}
      className={cn(
        "relative w-full scroll-mt-14",
        isDark ? "bg-[#0b1d2a] text-white" : "bg-[#f7f7f5] text-[#171a20]"
      )}
    >
      <header className="relative flex min-h-[58vh] flex-col justify-center px-5 py-24 sm:px-10">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${program.imageUrl})` }}
        />
        <div
          className={cn(
            "absolute inset-0",
            isDark
              ? "bg-gradient-to-b from-black/75 via-black/65 to-[#0b1d2a]"
              : "bg-gradient-to-b from-black/55 via-black/40 to-[#f7f7f5]"
          )}
        />

        <div className="relative z-10 mx-auto w-full max-w-5xl text-white">
          {program.badgeLabel && (
            <p className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-white/90 backdrop-blur-sm sm:text-xs">
              {program.badgeLabel}
            </p>
          )}
          <h2 className="mt-4 text-3xl font-semibold tracking-tight leading-tight sm:text-5xl">
            {program.title}
          </h2>
          {program.subtitle && (
            <p className="mt-3 max-w-3xl text-sm font-medium leading-relaxed text-white/90 sm:text-lg">
              {program.subtitle}
            </p>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonGeneric
              type="button"
              variant="primary"
              className="h-11 w-full px-6 font-semibold sm:w-auto"
              onClick={() => openModal(primaryMode, program.slug)}
            >
              {program.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </ButtonGeneric>
            <ButtonGeneric
              type="button"
              variant="secondary"
              className="h-11 w-full px-6 font-semibold sm:w-auto"
              onClick={() => openModal("dossier", program.slug)}
            >
              {program.secondaryCta}
            </ButtonGeneric>
          </div>
        </div>
      </header>

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-16 px-5 py-16 sm:px-10 sm:py-20">
        {blocks.map(renderBlock)}
      </div>
    </section>
  );
}
