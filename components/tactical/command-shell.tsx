"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import {
  AlertTriangle,
  Crosshair,
  FileText,
  Inbox,
  MapPin,
  Menu,
  Moon,
  Radio,
  Search,
  Shield,
  Sun,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type UnitStatus = "nominal" | "escalated" | "critical";

interface TacticalUnit {
  id: string;
  name: string;
  commander: string;
  sector: string;
  distanceKm: number;
  coordinates: string;
  status: UnitStatus;
  incidentCount: number;
  gridPos: { x: number; y: number };
}

interface DockCategory {
  id: string;
  label: string;
  count: number;
  status: UnitStatus | "neutral";
  summary: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TACTICAL_UNITS: TacticalUnit[] = [
  {
    id: "brigade-01",
    name: "1st Mechanized Brigade",
    commander: "Col. M. Okello",
    sector: "Sector Alpha — Northern Corridor",
    distanceKm: 5,
    coordinates: "00°18'49\"N 32°34'52\"E",
    status: "escalated",
    incidentCount: 14,
    gridPos: { x: 42, y: 38 },
  },
  {
    id: "brigade-02",
    name: "3rd Recon Division",
    commander: "Lt. Col. S. Namukasa",
    sector: "Sector Bravo — Western Ridge",
    distanceKm: 12,
    coordinates: "00°21'14\"N 32°29'08\"E",
    status: "nominal",
    incidentCount: 44,
    gridPos: { x: 26, y: 54 },
  },
  {
    id: "brigade-03",
    name: "5th Rapid Response",
    commander: "Maj. D. Kiggundu",
    sector: "Sector Charlie — Central Hub",
    distanceKm: 3,
    coordinates: "00°19'02\"N 32°35'19\"E",
    status: "critical",
    incidentCount: 21,
    gridPos: { x: 58, y: 44 },
  },
  {
    id: "brigade-04",
    name: "7th Signals & Cyber",
    commander: "Capt. R. Atuhaire",
    sector: "Sector Delta — Command Relay",
    distanceKm: 8,
    coordinates: "00°16'33\"N 32°37'41\"E",
    status: "nominal",
    incidentCount: 80,
    gridPos: { x: 71, y: 61 },
  },
  {
    id: "brigade-05",
    name: "9th Border Patrol",
    commander: "Maj. P. Tumwine",
    sector: "Sector Echo — Eastern Perimeter",
    distanceKm: 24,
    coordinates: "00°24'10\"N 32°42'15\"E",
    status: "escalated",
    incidentCount: 19,
    gridPos: { x: 65, y: 27 },
  },
];

const DOCK_CATEGORIES: DockCategory[] = [
  {
    id: "escalated",
    label: "ESCALATED",
    count: 14,
    status: "escalated",
    summary: "Priority field escalations awaiting command review.",
    icon: AlertTriangle,
  },
  {
    id: "unit-location",
    label: "UNIT LOCATION",
    count: 44,
    status: "neutral",
    summary: "Active GPS/grid beacons reporting within operational theater.",
    icon: MapPin,
  },
  {
    id: "unit-incidents",
    label: "UNIT INCIDENTS",
    count: 21,
    status: "critical",
    summary: "Logged security incidents assigned to active brigades.",
    icon: Crosshair,
  },
  {
    id: "opn-sitreps",
    label: "OPN SITREPS",
    count: 80,
    status: "nominal",
    summary: "Verified operational situation reports filed in the last 24h.",
    icon: FileText,
  },
  {
    id: "incoming-incidents",
    label: "INCOMING INCIDENTS",
    count: 19,
    status: "neutral",
    summary: "Unprocessed public and field dispatches queued for triage.",
    icon: Inbox,
  },
];

const STATUS_DOT_CLASS: Record<UnitStatus, string> = {
  nominal: "bg-status-nominal",
  escalated: "bg-status-escalated",
  critical: "bg-status-critical",
};

const STATUS_LABEL: Record<UnitStatus, string> = {
  nominal: "Nominal",
  escalated: "Escalated",
  critical: "Critical",
};

export function CommandShell() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedUnitId, setSelectedUnitId] = React.useState<string>(
    TACTICAL_UNITS[0].id
  );
  const [activeDockId, setActiveDockId] = React.useState<string>(
    DOCK_CATEGORIES[0].id
  );
  const [mobileRosterOpen, setMobileRosterOpen] = React.useState(false);

  React.useEffect(() => {
    if (!mobileRosterOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileRosterOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileRosterOpen]);

  const statusCounts = React.useMemo(
    () =>
      TACTICAL_UNITS.reduce(
        (acc, unit) => {
          acc[unit.status] += 1;
          return acc;
        },
        { nominal: 0, escalated: 0, critical: 0 } satisfies Record<
          UnitStatus,
          number
        >
      ),
    []
  );

  const filteredUnits = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return TACTICAL_UNITS;
    return TACTICAL_UNITS.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.commander.toLowerCase().includes(q) ||
        u.sector.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const selectedUnit =
    TACTICAL_UNITS.find((u) => u.id === selectedUnitId) ?? TACTICAL_UNITS[0];
  const activeDock =
    DOCK_CATEGORIES.find((d) => d.id === activeDockId) ?? DOCK_CATEGORIES[0];

  const rosterContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-outline-variant px-4 py-3">
        <div>
          <p className="type-label-sm uppercase text-on-surface-variant">
            ACTIVE ROSTER
          </p>
          <h2 className="type-title-md text-on-surface">
            Brigades &amp; Divisions
          </h2>
        </div>
        <Badge variant="outline" className="type-mono-sm">
          {filteredUnits.length} UNITS
        </Badge>
      </div>

      <div className="border-b border-outline-variant p-3 md:hidden">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-on-surface-variant"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter units, officers, or sectors..."
            aria-label="Filter units in roster"
            className="type-body-md h-9 w-full rounded-[8px] border border-outline-variant bg-surface-container pr-3 pl-9 text-on-surface placeholder:text-on-surface-variant/70 transition-state focus:border-secondary focus:outline-none focus:ring-2 focus:ring-ring/40"
          />
        </div>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto p-3">
        {filteredUnits.length === 0 ? (
          <div className="rounded-[8px] border border-outline-variant bg-surface-container p-4 text-center">
            <p className="type-body-sm text-on-surface-variant">
              No units match &ldquo;{searchQuery}&rdquo;.
            </p>
          </div>
        ) : (
          filteredUnits.map((unit) => {
            const isSelected = unit.id === selectedUnit.id;
            return (
              <button
                key={unit.id}
                type="button"
                onClick={() => {
                  setSelectedUnitId(unit.id);
                  setMobileRosterOpen(false);
                }}
                aria-current={isSelected ? "true" : undefined}
                className={cn(
                  "w-full rounded-[8px] border p-3 text-left transition-state focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isSelected
                    ? "border-primary-container bg-surface-container-high"
                    : "border-outline-variant bg-surface-container hover:bg-surface-container-high/70"
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={cn(
                        "size-2 shrink-0 rounded-full",
                        STATUS_DOT_CLASS[unit.status]
                      )}
                      aria-hidden="true"
                    />
                    <span className="type-title-md truncate text-on-surface">
                      {unit.name}
                    </span>
                  </div>
                  <Badge variant={unit.status}>{unit.incidentCount}</Badge>
                </div>

                <p className="type-body-sm mt-1 truncate text-on-surface-variant">
                  {unit.commander} &middot; {unit.sector}
                </p>

                <div className="mt-2 flex items-center justify-between border-t border-outline-variant/60 pt-2">
                  <span className="type-mono-sm text-secondary">
                    {unit.distanceKm} km away
                  </span>
                  <span className="type-label-sm uppercase text-on-surface-variant">
                    {STATUS_LABEL[unit.status]}
                  </span>
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground lg:h-dvh lg:overflow-hidden">
      {/* Top 64px Command Bar */}
      <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-outline-variant bg-surface-container-lowest px-4 lg:px-5">
        <div className="flex items-center gap-3 min-w-0">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileRosterOpen((prev) => !prev)}
            aria-label={mobileRosterOpen ? "Close unit roster" : "Open unit roster"}
            aria-expanded={mobileRosterOpen}
          >
            {mobileRosterOpen ? <X /> : <Menu />}
          </Button>

          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-[8px] border border-primary/30 bg-primary-container text-on-primary-container">
              <Shield className="size-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="type-title-md truncate text-on-surface">
                  Sentinel Tactical Command
                </h1>
                <Badge variant="tactical" className="hidden sm:inline-flex">
                  NSIS
                </Badge>
              </div>
              <p className="type-label-sm hidden truncate uppercase text-on-surface-variant sm:block">
                NATIONAL SECURITY INFORMATION SYSTEM
              </p>
            </div>
          </div>
        </div>

        {/* Searchbar */}
        <div className="relative hidden max-w-sm flex-1 md:block">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-on-surface-variant"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter units, officers, or sectors..."
            aria-label="Filter units, officers, or sectors"
            className="type-body-md h-9 w-full rounded-[8px] border border-outline-variant bg-surface-container-low pr-3 pl-9 text-on-surface placeholder:text-on-surface-variant/70 transition-state focus:border-secondary focus:outline-none focus:ring-2 focus:ring-ring/40"
          />
        </div>

        {/* Live Status Summary & Theme Toggle */}
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1.5 xl:flex">
            <Badge variant="nominal">
              <span className="size-1.5 rounded-full bg-status-nominal" />
              NOMINAL {statusCounts.nominal}
            </Badge>
            <Badge variant="escalated">
              <span className="size-1.5 rounded-full bg-status-escalated" />
              ESCALATED {statusCounts.escalated}
            </Badge>
            <Badge variant="critical">
              <span className="size-1.5 rounded-full bg-status-critical" />
              CRITICAL {statusCounts.critical}
            </Badge>
          </div>

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            aria-label="Toggle color theme"
          >
            {mounted && resolvedTheme === "light" ? <Moon /> : <Sun />}
          </Button>
        </div>
      </header>

      {/* Main Workspace: Left 340px Roster Rail + Fluid Tactical Canvas */}
      <div className="relative flex flex-1 flex-col lg:min-h-0 lg:flex-row">
        {/* Desktop Persistent 340px Rail */}
        <aside
          aria-label="Unit roster"
          className="hidden w-[340px] shrink-0 border-r border-outline-variant bg-surface-container-low lg:block"
        >
          {rosterContent}
        </aside>

        {/* Mobile/Tablet Slide-Over Drawer */}
        {mobileRosterOpen && (
          <div className="fixed inset-0 top-16 z-40 flex lg:hidden">
            <div
              className="fixed inset-0 top-16 bg-surface-container-lowest/75 backdrop-blur-xs"
              onClick={() => setMobileRosterOpen(false)}
              aria-hidden="true"
            />
            <aside
              aria-label="Unit roster drawer"
              className="relative z-10 h-full w-[min(340px,88vw)] border-r border-outline-variant bg-surface-container-low animate-in slide-in-from-left duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)]"
            >
              {rosterContent}
            </aside>
          </div>
        )}

        {/* Fluid Tactical Canvas + Bottom 5-Card Operations Dock */}
        <main className="flex flex-1 flex-col justify-between bg-background lg:min-h-0">
          {/* Tactical Map Canvas */}
          <section
            aria-label="Tactical situational canvas"
            className="relative flex flex-1 flex-col justify-between overflow-hidden p-4 lg:p-5"
          >
            {/* Subtle Technical Grid Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "linear-gradient(to right, var(--outline-variant) 1px, transparent 1px), linear-gradient(to bottom, var(--outline-variant) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />

            {/* Floating Unit Telemetry Card */}
            <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <Card
                size="sm"
                className="w-full max-w-md bg-surface-container/95 backdrop-blur-xs"
              >
                <CardContent className="px-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="type-label-sm uppercase text-secondary">
                      SELECTED UNIT TELEMETRY
                    </span>
                    <Badge variant={selectedUnit.status}>
                      {STATUS_LABEL[selectedUnit.status]}
                    </Badge>
                  </div>
                  <h2 className="type-headline-md mt-1 text-on-surface">
                    {selectedUnit.name}
                  </h2>
                  <p className="type-body-sm text-on-surface-variant">
                    {selectedUnit.commander} &middot; {selectedUnit.sector}
                  </p>
                  <div className="mt-3 grid grid-cols-3 gap-2 border-t border-outline-variant pt-2.5">
                    <div>
                      <p className="type-label-sm uppercase text-on-surface-variant">
                        RANGE
                      </p>
                      <p className="type-mono-sm text-on-surface">
                        {selectedUnit.distanceKm} km away
                      </p>
                    </div>
                    <div>
                      <p className="type-label-sm uppercase text-on-surface-variant">
                        INCIDENTS
                      </p>
                      <p className="type-mono-sm text-on-surface">
                        {selectedUnit.incidentCount}
                      </p>
                    </div>
                    <div>
                      <p className="type-label-sm uppercase text-on-surface-variant">
                        GRID REF
                      </p>
                      <p className="type-mono-sm truncate text-secondary">
                        {selectedUnit.coordinates}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex items-center gap-2 self-start rounded-[8px] border border-outline-variant bg-surface-container/95 px-3 py-2">
                <Radio className="size-4 text-status-nominal" aria-hidden="true" />
                <div>
                  <p className="type-label-sm uppercase text-on-surface-variant">
                    DOCK CHANNEL
                  </p>
                  <p className="type-mono-sm text-on-surface">
                    {activeDock.label} ({activeDock.count})
                  </p>
                </div>
              </div>
            </div>

            {/* Tactical Unit Pins on Canvas */}
            <div className="relative z-10 my-6 min-h-[220px] flex-1 rounded-[12px] border border-outline-variant/60 bg-surface-container-lowest/40">
              {TACTICAL_UNITS.map((unit) => {
                const isSelected = unit.id === selectedUnit.id;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    onClick={() => setSelectedUnitId(unit.id)}
                    style={{
                      left: `${unit.gridPos.x}%`,
                      top: `${unit.gridPos.y}%`,
                    }}
                    className={cn(
                      "absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-full border px-2.5 py-1 transition-state focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isSelected
                        ? "z-20 border-secondary bg-primary-container text-on-primary-container"
                        : "z-10 border-outline-variant bg-surface-container text-on-surface hover:bg-surface-container-high"
                    )}
                  >
                    <span
                      className={cn(
                        "size-2 rounded-full",
                        STATUS_DOT_CLASS[unit.status]
                      )}
                      aria-hidden="true"
                    />
                    <span className="type-mono-sm whitespace-nowrap">
                      {unit.id.toUpperCase()}
                    </span>
                  </button>
                );
              })}

              <div className="absolute right-3 bottom-3 rounded-[6px] border border-outline-variant bg-surface-container/90 px-2.5 py-1.5">
                <p className="type-body-sm text-on-surface-variant">
                  {activeDock.summary}
                </p>
              </div>
            </div>
          </section>

          {/* Bottom 5-Card Operations Dock */}
          <section
            aria-label="Operations dock"
            className="shrink-0 border-t border-outline-variant bg-surface-container-lowest p-3 lg:px-5 lg:py-4"
          >
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
              {DOCK_CATEGORIES.map((item) => {
                const Icon = item.icon;
                const isActive = item.id === activeDock.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveDockId(item.id)}
                    aria-pressed={isActive}
                    className={cn(
                      "flex flex-col justify-between rounded-[8px] border p-3 text-left transition-state focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive
                        ? "border-secondary bg-surface-container-high"
                        : "border-outline-variant bg-surface-container hover:bg-surface-container-high/70"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Icon
                        className={cn(
                          "size-4 shrink-0",
                          isActive ? "text-secondary" : "text-on-surface-variant"
                        )}
                        aria-hidden="true"
                      />
                      <Badge
                        variant={
                          item.status === "neutral" ? "outline" : item.status
                        }
                      >
                        {item.count}
                      </Badge>
                    </div>
                    <span className="type-label-sm mt-3 uppercase text-on-surface">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
