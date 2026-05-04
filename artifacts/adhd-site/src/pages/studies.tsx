import { useState, useMemo } from "react";
import { Layout } from "@/components/layout";
import { Container } from "@/components/container";
import { ResearchGlobe } from "@/components/research-globe";
import rawData from "@assets/studies_1777742126967.json";
import { ldxStudies } from "@/data/ldx-studies";
import { Search, X, Globe, BookOpen, Calendar, ExternalLink } from "lucide-react";

interface Study {
  _id: string;
  author: string;
  country: string;
  doi: string;
  journal: string;
  source: string;
  subject: string;
  summary: string;
  year: number;
}

const jsonStudies: Study[] = (rawData as { status: string; value: Study[] }).value;
const studies: Study[] = [...jsonStudies, ...ldxStudies];

const SOURCE_LABELS: Record<string, string> = {
  international_studies: "International Research",
  us_ldx_studies: "U.S. LDX Studies",
  clinical_facts: "Clinical Facts",
};

const SOURCE_COLORS: Record<string, string> = {
  international_studies: "border-[#005ea2] text-[#73b3e7]",
  us_ldx_studies: "border-[#565c65] t-body",
  clinical_facts: "border-white/20 t-sub",
};

const allSources = [...new Set(studies.map((s) => s.source))].sort();
const allCountries = [...new Set(studies.map((s) => s.country))].sort();
const minYear = Math.min(...studies.map((s) => s.year));
const maxYear = Math.max(...studies.map((s) => s.year));

export default function Studies() {
  const [query, setQuery] = useState("");
  const [selectedSource, setSelectedSource] = useState<string>("all");
  const [selectedCountry, setSelectedCountry] = useState<string>("all");
  const [yearFrom, setYearFrom] = useState<number>(minYear);
  const [yearTo, setYearTo] = useState<number>(maxYear);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return studies.filter((s) => {
      const matchQuery =
        !q ||
        s.title?.toLowerCase().includes(q) ||
        s.author.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.journal.toLowerCase().includes(q) ||
        s.subject.toLowerCase().includes(q) ||
        s.country.toLowerCase().includes(q);
      const matchSource = selectedSource === "all" || s.source === selectedSource;
      const matchCountry = selectedCountry === "all" || s.country === selectedCountry;
      const matchYear = s.year >= yearFrom && s.year <= yearTo;
      return matchQuery && matchSource && matchCountry && matchYear;
    });
  }, [query, selectedSource, selectedCountry, yearFrom, yearTo]);

  const hasFilters =
    query || selectedSource !== "all" || selectedCountry !== "all" || yearFrom !== minYear || yearTo !== maxYear;

  function clearFilters() {
    setQuery("");
    setSelectedSource("all");
    setSelectedCountry("all");
    setYearFrom(minYear);
    setYearTo(maxYear);
  }

  const sourceCount = (src: string) =>
    studies.filter((s) => s.source === src).length;

  return (
    <Layout>
      {/* Page header */}
      <div className="hero-depth border-b border-white/10">
        <Container className="py-8 md:py-10">
          <div className="inline-block border border-white/15 px-3 py-1 mb-3">
            <span className="t-body text-xs font-semibold tracking-wide">
              Research Library
            </span>
          </div>
          <h1 className="text-2xl md:text-4xl font-bold text-white">Research Studies</h1>
          <p className="mt-2 text-sm md:text-base t-sub max-w-2xl">
            {studies.length} peer-reviewed studies, clinical guidelines, and trial data on ADHD
            stimulant therapy — spanning {minYear}–{maxYear} across {allCountries.length} countries.
          </p>

          {/* Source quick-stats */}
          <div className="flex flex-wrap gap-2 md:gap-4 mt-4 md:mt-6">
            {allSources.map((src) => (
              <button
                key={src}
                onClick={() => setSelectedSource(selectedSource === src ? "all" : src)}
                className={`flex items-center gap-2 border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selectedSource === src
                    ? "border-[#005ea2] bg-[#005ea2]/10 text-white"
                    : "border-white/10 t-sub hover:border-white/20 hover:text-white"
                }`}
              >
                <BookOpen className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">{SOURCE_LABELS[src] ?? src}</span>
                <span className="sm:hidden">{(SOURCE_LABELS[src] ?? src).split(" ")[0]}</span>
                <span className="t-muted tabular-nums">{sourceCount(src)}</span>
              </button>
            ))}
          </div>
        </Container>
      </div>

      {/* Globe */}
      <ResearchGlobe />

      <div className="">
        <Container className="py-6 md:py-8">
          {/* Filters bar */}
          <div className="card-row-depth border border-white/8 p-3.5 md:p-4 mb-4 md:mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5 md:gap-3">
              {/* Search */}
              <div className="sm:col-span-2 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 t-muted" aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Search author, summary, journal..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full bg-[#0d0d0d] border border-white/10 text-white placeholder:t-ghost pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-white/25"
                  aria-label="Search studies"
                />
              </div>

              {/* Source */}
              <select
                value={selectedSource}
                onChange={(e) => setSelectedSource(e.target.value)}
                className="bg-[#0d0d0d] border border-white/10 t-body px-3 py-2 text-sm focus:outline-none focus:border-white/25"
                aria-label="Filter by source"
              >
                <option value="all">All Sources</option>
                {allSources.map((src) => (
                  <option key={src} value={src}>
                    {SOURCE_LABELS[src] ?? src}
                  </option>
                ))}
              </select>

              {/* Country */}
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="bg-[#0d0d0d] border border-white/10 t-body px-3 py-2 text-sm focus:outline-none focus:border-white/25"
                aria-label="Filter by country"
              >
                <option value="all">All Countries</option>
                {allCountries.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Year range */}
            <div className="flex items-center gap-2 md:gap-3 mt-2.5 md:mt-3 flex-wrap">
              <span className="text-xs t-muted tracking-wide font-semibold">Year:</span>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={minYear}
                  max={yearTo}
                  value={yearFrom}
                  onChange={(e) => setYearFrom(Number(e.target.value))}
                  className="w-18 md:w-20 bg-[#0d0d0d] border border-white/10 t-body px-2 py-1 text-sm tabular-nums focus:outline-none focus:border-white/25"
                  style={{ width: "4.5rem" }}
                  aria-label="Year from"
                />
                <span className="t-muted">–</span>
                <input
                  type="number"
                  min={yearFrom}
                  max={maxYear}
                  value={yearTo}
                  onChange={(e) => setYearTo(Number(e.target.value))}
                  className="w-18 md:w-20 bg-[#0d0d0d] border border-white/10 t-body px-2 py-1 text-sm tabular-nums focus:outline-none focus:border-white/25"
                  style={{ width: "4.5rem" }}
                  aria-label="Year to"
                />
              </div>

              {hasFilters && (
                <button
                  onClick={clearFilters}
                  className="ml-auto flex items-center gap-1.5 text-xs t-sub hover:text-white border border-white/10 hover:border-white/20 px-3 py-1.5 transition-colors"
                >
                  <X className="w-3 h-3" aria-hidden="true" />
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Results count */}
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <p className="text-sm t-muted">
              Showing{" "}
              <span className="text-white font-semibold tabular-nums">{filtered.length}</span>
              {" "}of {studies.length} studies
            </p>
          </div>

          {/* Studies list */}
          {filtered.length === 0 ? (
            <div className="border border-white/10 p-8 md:p-12 text-center">
              <Search className="w-8 h-8 t-ghost mx-auto mb-3" aria-hidden="true" />
              <p className="t-sub">No studies match your filters.</p>
              <button onClick={clearFilters} className="mt-3 text-[#005ea2] text-sm hover:underline">
                Clear all filters
              </button>
            </div>
          ) : (
            <ul className="space-y-px" aria-label="Research studies">
              {filtered.map((study) => (
                <li
                  key={study._id}
                  className="card-row-depth border border-white/5 hover:border-white/10 transition-colors p-4 md:p-6"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex-1 min-w-0">
                      {/* Header row */}
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span
                          className={`text-[10px] font-semibold tracking-wide border px-2 py-0.5 ${SOURCE_COLORS[study.source] ?? "border-white/10 t-muted"}`}
                        >
                          {SOURCE_LABELS[study.source] ?? study.source}
                        </span>
                        {study.subject && (
                          <span className="text-[10px] font-semibold tracking-wide border border-white/8 t-ghost px-2 py-0.5">
                            {study.subject}
                          </span>
                        )}
                        {/* Year inline on mobile */}
                        <span className="ml-auto flex items-center gap-1 text-xs font-bold t-body tabular-nums md:hidden">
                          <Calendar className="w-3 h-3 t-muted" aria-hidden="true" />
                          {study.year}
                        </span>
                      </div>

                      {/* Summary */}
                      <p className="text-[#e0e0e0] text-sm leading-relaxed font-medium mb-2 md:mb-3">
                        {study.summary}
                      </p>

                      {/* Meta row */}
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs t-muted">
                        <span className="t-sub font-semibold">{study.author}</span>
                        <span className="hidden sm:flex items-center gap-1">
                          <BookOpen className="w-3 h-3" aria-hidden="true" />
                          {study.journal}
                        </span>
                        <span className="flex items-center gap-1">
                          <Globe className="w-3 h-3" aria-hidden="true" />
                          {study.country}
                        </span>
                        {study.doi && study.doi !== "N/A" && study.doi !== "N/A (Guideline)" && (
                          <a
                            href={`https://doi.org/${study.doi}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 t-sub hover:text-white transition-colors"
                          >
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                            DOI
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Year badge — desktop only */}
                    <div className="hidden md:flex shrink-0 items-center gap-1.5 text-sm font-bold text-white tabular-nums">
                      <Calendar className="w-3.5 h-3.5 t-muted" aria-hidden="true" />
                      {study.year}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </div>
    </Layout>
  );
}
