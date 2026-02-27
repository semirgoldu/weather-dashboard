"use client";

import { useState, useCallback } from "react";
import { Input } from "@/components/ui/input";
import { geocode, GeoLocation } from "@/lib/weather";

interface SearchBarProps {
  onSelect: (location: GeoLocation) => void;
}

export default function SearchBar({ onSelect }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GeoLocation[]>([]);
  const [loading, setLoading] = useState(false);

  const search = useCallback(async (value: string) => {
    setQuery(value);
    if (value.length < 2) { setResults([]); return; }
    setLoading(true);
    const locations = await geocode(value);
    setResults(locations);
    setLoading(false);
  }, []);

  const handleSelect = (location: GeoLocation) => {
    setQuery(`${location.name}, ${location.country}`);
    setResults([]);
    onSelect(location);
  };

  return (
    <div className="relative w-full max-w-md">
      <Input
        value={query}
        onChange={(e) => search(e.target.value)}
        placeholder="Search city or country..."
        className="w-full text-base"
      />
      {loading && (
        <div className="absolute top-full mt-1 w-full bg-background border rounded-md p-2 text-sm text-muted-foreground">
          Searching...
        </div>
      )}
      {results.length > 0 && (
        <ul className="absolute top-full mt-1 w-full bg-background border rounded-md shadow-lg z-10 overflow-hidden">
          {results.map((loc, i) => (
            <li
              key={i}
              onClick={() => handleSelect(loc)}
              className="px-4 py-2 cursor-pointer hover:bg-muted text-sm"
            >
              {loc.name}, {loc.country}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
