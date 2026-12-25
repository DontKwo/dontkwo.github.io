import React, { useEffect, useMemo, useState } from "react";
import { AppShell, EmptyState, IconCrossfade, RubberBandScroll } from "@dontkwo/astryx-ui";
import { portfolioStyles, sx } from "./styles";

type CategoryId = "all" | "productivity" | "engineering" | "learning" | "system";

interface PortfolioApp {
  id: string;
  name: string;
  category: Exclude<CategoryId, "all">;
  platforms: string;
  description: string;
  icon: string;
  demoUrl: string | null;
  releaseUrl: string;
  sourceUrl: string;
}

const APPS: PortfolioApp[] = [
  {
    id: "OpenRecipeBook",
    name: "OpenRecipeBook",
    category: "productivity",
    platforms: "Web, Windows, macOS, Linux, Android",
    description: "Plain-file recipes synced across folders, dynamic serving scaling, weekly meal planning, and smart grocery lists.",
    icon: "https://raw.githubusercontent.com/DontKwo/OpenRecipeBook/main/assets/icon.png",
    demoUrl: "https://dontkwo.github.io/OpenRecipeBook/",
    releaseUrl: "https://github.com/DontKwo/OpenRecipeBook/releases/latest",
    sourceUrl: "https://github.com/DontKwo/OpenRecipeBook",
  },
  {
    id: "vaultpilot",
    name: "VaultPilot",
    category: "productivity",
    platforms: "Web, Windows, macOS, Linux, Android",
    description: "Local AI photo captioning, video transcription with WebVTT captions, metadata editor, portable drive mode, and Immich integration.",
    icon: "https://raw.githubusercontent.com/DontKwo/vaultpilot/main/assets/icon.png",
    demoUrl: "https://dontkwo.github.io/vaultpilot/",
    releaseUrl: "https://github.com/DontKwo/vaultpilot/releases/latest",
    sourceUrl: "https://github.com/DontKwo/vaultpilot",
  },
  {
    id: "MovePlanner",
    name: "MovePlanner",
    category: "productivity",
    platforms: "Web, Windows, Linux, Android",
    description: "Combinatorial household move optimizer across vehicles, travelers, containers, furniture move vs replace math, and car loan comparison.",
    icon: "https://raw.githubusercontent.com/DontKwo/MovePlanner/main/assets/icon.png",
    demoUrl: "https://dontkwo.github.io/MovePlanner/",
    releaseUrl: "https://github.com/DontKwo/MovePlanner/releases/latest",
    sourceUrl: "https://github.com/DontKwo/MovePlanner",
  },
  {
    id: "FOSSEverything",
    name: "FOSSEverything",
    category: "productivity",
    platforms: "Web, Windows, macOS, Linux, Android",
    description: "24 local utility tools for PDFs, images, OCR, SVG vectorization, audio/video trimming, and 3D STL/STEP inspection.",
    icon: "https://raw.githubusercontent.com/DontKwo/FOSSEverything/main/assets/icon.png",
    demoUrl: "https://dontkwo.github.io/FOSSEverything/",
    releaseUrl: "https://github.com/DontKwo/FOSSEverything/releases/latest",
    sourceUrl: "https://github.com/DontKwo/FOSSEverything",
  },
  {
    id: "RocketAutoDesigner",
    name: "RocketAutoDesigner",
    category: "engineering",
    platforms: "Web, Windows, macOS, Linux, Android",
    description: "Multi-stage launch vehicle sizing, aerodynamic clearance checking, 3D Cp panel visualization, and runnable OpenFOAM CFD case export.",
    icon: "https://raw.githubusercontent.com/DontKwo/RocketAutoDesigner/main/assets/icon.png",
    demoUrl: "https://dontkwo.github.io/RocketAutoDesigner/",
    releaseUrl: "https://github.com/DontKwo/RocketAutoDesigner/releases/latest",
    sourceUrl: "https://github.com/DontKwo/RocketAutoDesigner",
  },
  {
    id: "OpenUniversalRadio",
    name: "OpenUniversalRadio",
    category: "engineering",
    platforms: "Web, Windows, macOS, Linux, Android",
    description: "Offline software-defined radio sandbox featuring real-time spectrum/waterfall synthesis and transmit compliance checks.",
    icon: "https://raw.githubusercontent.com/DontKwo/OpenUniversalRadio/main/assets/icon.png",
    demoUrl: "https://dontkwo.github.io/OpenUniversalRadio/",
    releaseUrl: "https://github.com/DontKwo/OpenUniversalRadio/releases/latest",
    sourceUrl: "https://github.com/DontKwo/OpenUniversalRadio",
  },
  {
    id: "formulaflash",
    name: "FormulaFlash",
    category: "learning",
    platforms: "Web, Windows, macOS, Linux, Android",
    description: "Algebra-aware formula flashcards: type rearranged equations from memory and verify symbolic equivalence offline.",
    icon: "https://raw.githubusercontent.com/DontKwo/formulaflash/main/assets/icon.png",
    demoUrl: "https://dontkwo.github.io/formulaflash/",
    releaseUrl: "https://github.com/DontKwo/formulaflash/releases/latest",
    sourceUrl: "https://github.com/DontKwo/formulaflash",
  },
  {
    id: "AutoSpanish",
    name: "AutoSpanish",
    category: "learning",
    platforms: "Web, Windows, Linux, Android",
    description: "Grammar-aware Spanish flashcard generator backed by offline SQLite FTS5 dictionary lookup and spaced repetition.",
    icon: "https://raw.githubusercontent.com/DontKwo/AutoSpanish/main/assets/icon.png",
    demoUrl: "https://dontkwo.github.io/AutoSpanish/",
    releaseUrl: "https://github.com/DontKwo/AutoSpanish/releases/latest",
    sourceUrl: "https://github.com/DontKwo/AutoSpanish",
  },
  {
    id: "time-is-money-sim",
    name: "TimeIsMoneySim",
    category: "system",
    platforms: "Web, Windows, Linux, Android",
    description: "Deterministic day-by-day personal finance, paycheck, tax bracket, mortgage, 401(k), historical cohort, and Monte Carlo simulator.",
    icon: "https://raw.githubusercontent.com/DontKwo/time-is-money-sim/main/assets/icon.png",
    demoUrl: "https://dontkwo.github.io/time-is-money-sim/",
    releaseUrl: "https://github.com/DontKwo/time-is-money-sim/releases/latest",
    sourceUrl: "https://github.com/DontKwo/time-is-money-sim",
  },
  {
    id: "VibeGuard",
    name: "VibeGuard",
    category: "system",
    platforms: "Web, Windows, macOS, Linux, Android",
    description: "Pre-run artifact scanner, process tree grouping, per-app network controls, and sandbox launcher.",
    icon: "https://raw.githubusercontent.com/DontKwo/VibeGuard/main/assets/icon.png",
    demoUrl: "https://dontkwo.github.io/VibeGuard/",
    releaseUrl: "https://github.com/DontKwo/VibeGuard/releases/latest",
    sourceUrl: "https://github.com/DontKwo/VibeGuard",
  },
  {
    id: "ai-dev-tools",
    name: "ai-dev-tools",
    category: "system",
    platforms: "Web, Windows, macOS, Linux, Android, CLI",
    description: "Agent coding guardrails syncing rules across 11 tools with a 155-rule strict AST/UI linter, Repo Triage, and 44 MCP tools.",
    icon: "https://raw.githubusercontent.com/DontKwo/ai-dev-tools/main/assets/icon.png",
    demoUrl: "https://dontkwo.github.io/ai-dev-tools/",
    releaseUrl: "https://github.com/DontKwo/ai-dev-tools/releases/latest",
    sourceUrl: "https://github.com/DontKwo/ai-dev-tools",
  },
  {
    id: "sane-windows",
    name: "Sane Windows",
    category: "system",
    platforms: "Windows",
    description: "Declarative YAML Windows 10/11 system configurator with safety preview, rollback snapshots, and PowerShell export.",
    icon: "https://raw.githubusercontent.com/DontKwo/sane-windows/main/assets/icon.png",
    demoUrl: null,
    releaseUrl: "https://github.com/DontKwo/sane-windows/releases/latest",
    sourceUrl: "https://github.com/DontKwo/sane-windows",
  },
];

function SunSvg(): React.ReactElement {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonSvg(): React.ReactElement {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export function App(): React.ReactElement {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const saved = typeof window !== "undefined" ? window.localStorage.getItem("dontkwo_theme") : null;
    return saved === "light" ? "light" : "dark";
  });
  const [category, setCategory] = useState<CategoryId>("all");
  const [query, setQuery] = useState<string>("");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("dontkwo_theme", theme);
  }, [theme]);

  const visibleApps = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return APPS.filter((app) => {
      const catOk = category === "all" || app.category === category;
      const queryOk = !trimmed || app.name.toLowerCase().includes(trimmed) || app.description.toLowerCase().includes(trimmed) || app.platforms.toLowerCase().includes(trimmed);
      return catOk && queryOk;
    });
  }, [category, query]);

  return (
    <AppShell
      markText="DK"
      title="DontKwo Software Portfolio"
      subtitle="Offline-first WebAssembly, Desktop (Tauri v2), Android, and Engineering apps."
      headerActions={
        <div {...sx("", portfolioStyles.topActions)}>
          <input
            type="search"
            data-testid="filter.search"
            aria-label="Search applications"
            placeholder="Search apps, stacks, features..."
            value={query}
            onChange={(ev) => setQuery(ev.target.value)}
            {...sx("", portfolioStyles.searchInput)}
          />
          <button
            type="button"
            data-testid="header.theme_toggle"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
            {...sx("", portfolioStyles.actionBtn)}
          >
            <IconCrossfade
              active={theme === "dark"}
              whenActive={<SunSvg />}
              whenIdle={<MoonSvg />}
              label={theme === "dark" ? "Dark mode" : "Light mode"}
            />
          </button>
        </div>
      }
    >
      <RubberBandScroll>
        <div role="region" aria-label="Application categories" {...sx("", portfolioStyles.filterRow)}>
          <button
            type="button"
            data-testid="filter.all"
            aria-pressed={category === "all"}
            onClick={() => setCategory("all")}
            {...sx("", portfolioStyles.actionBtn, category === "all" && portfolioStyles.chipActive)}
          >
            All Apps
          </button>
          <button
            type="button"
            data-testid="filter.productivity"
            aria-pressed={category === "productivity"}
            onClick={() => setCategory("productivity")}
            {...sx("", portfolioStyles.actionBtn, category === "productivity" && portfolioStyles.chipActive)}
          >
            Productivity &amp; Local AI
          </button>
          <button
            type="button"
            data-testid="filter.engineering"
            aria-pressed={category === "engineering"}
            onClick={() => setCategory("engineering")}
            {...sx("", portfolioStyles.actionBtn, category === "engineering" && portfolioStyles.chipActive)}
          >
            Aerospace &amp; Engineering
          </button>
          <button
            type="button"
            data-testid="filter.learning"
            aria-pressed={category === "learning"}
            onClick={() => setCategory("learning")}
            {...sx("", portfolioStyles.actionBtn, category === "learning" && portfolioStyles.chipActive)}
          >
            Learning Tools
          </button>
          <button
            type="button"
            data-testid="filter.system"
            aria-pressed={category === "system"}
            onClick={() => setCategory("system")}
            {...sx("", portfolioStyles.actionBtn, category === "system" && portfolioStyles.chipActive)}
          >
            Finance &amp; System
          </button>
        </div>

        <div id="appList" {...sx("", portfolioStyles.listPanel)}>
          {visibleApps.length === 0 ? (
            <EmptyState title="No matching applications" hint="Clear the search filter or choose All Apps." />
          ) : (
            visibleApps.map((app) => (
              <article key={app.id} data-app-row={app.id} {...sx("", portfolioStyles.appRow)}>
                <div {...sx("", portfolioStyles.appIdentity)}>
                  <img src={app.icon} alt="" {...sx("", portfolioStyles.appIcon)} />
                  <div>
                    <h2 {...sx("", portfolioStyles.appTitle)}>{app.name}</h2>
                    <div {...sx("", portfolioStyles.appMeta)}>{app.platforms}</div>
                    <p {...sx("", portfolioStyles.appDesc)}>{app.description}</p>
                  </div>
                </div>
                <div {...sx("", portfolioStyles.topActions)}>
                  {app.demoUrl && (
                    <a
                      data-testid="app.demo_link"
                      href={app.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      {...sx("", portfolioStyles.primaryLink)}
                    >
                      Live Demo
                    </a>
                  )}
                  <a
                    data-testid="app.release_link"
                    href={app.releaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    {...sx("", app.demoUrl ? portfolioStyles.actionBtn : portfolioStyles.primaryLink)}
                  >
                    Releases
                  </a>
                  <a
                    data-testid="app.source_link"
                    href={app.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    {...sx("", portfolioStyles.actionBtn)}
                  >
                    Source
                  </a>
                </div>
              </article>
            ))
          )}
        </div>

        <footer {...sx("", portfolioStyles.footer)}>
          <span>All primary apps are MIT licensed and run locally on your own hardware.</span>
          <a
            data-testid="footer.github_link"
            href="https://github.com/DontKwo"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub Profile (@DontKwo)
          </a>
        </footer>
      </RubberBandScroll>
    </AppShell>
  );
}
