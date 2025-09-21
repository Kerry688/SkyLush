'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { MapPin, Plane, Globe, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { airports, type Airport, searchAirports } from '@/lib/airports-data';

interface AirportInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  className?: string;
}

// Popular airports for quick access
const popularAirports = airports.slice(0, 20);

export function AirportInput({ 
  value, 
  onChange, 
  placeholder = "e.g. NYC", 
  label,
  className 
}: AirportInputProps) {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState(value);
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  // Keep popover open when clicking inside it
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node) && 
          inputRef.current && !inputRef.current.contains(event.target as Node)) {
        setOpen(false);
        setIsFocused(false);
      }
    };

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [open]);

  // Enhanced filtering with comprehensive search
  const filteredAirports = useMemo(() => {
    if (!inputValue || inputValue.length < 1) {
      // Show popular airports when no input
      return popularAirports;
    }
    
    const searchTerm = inputValue.toLowerCase();
    const results = searchAirports(inputValue);
    
    return results.sort((a, b) => {
      // Prioritize exact code matches
      if (a.code.toLowerCase() === searchTerm) return -1;
      if (b.code.toLowerCase() === searchTerm) return 1;
      
      // Then prioritize code starts with
      if (a.code.toLowerCase().startsWith(searchTerm)) return -1;
      if (b.code.toLowerCase().startsWith(searchTerm)) return 1;
      
      // Then city matches
      if (a.city.toLowerCase().includes(searchTerm)) return -1;
      if (b.city.toLowerCase().includes(searchTerm)) return 1;
      
      // Then country matches
      if (a.country.toLowerCase().includes(searchTerm)) return -1;
      if (b.country.toLowerCase().includes(searchTerm)) return 1;
      
      return 0;
    }).slice(0, 20); // Limit results for performance
  }, [inputValue]);

  const handleSelect = (airport: Airport) => {
    onChange(airport.code);
    setInputValue(airport.code);
    setOpen(false);
  };

  const handleInputChange = (newValue: string) => {
    setInputValue(newValue.toUpperCase());
    onChange(newValue.toUpperCase());
    if (!open && newValue.length > 0) {
      setOpen(true);
    }
  };

  const handleInputFocus = () => {
    setIsFocused(true);
    setOpen(true);
  };

  const handleInputBlur = () => {
    // Delay blur to allow for selection
    setTimeout(() => {
      if (!isFocused) {
        setOpen(false);
      }
    }, 150);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && inputValue.length === 3) {
      setOpen(false);
      setIsFocused(false);
    }
    if (e.key === 'Escape') {
      setOpen(false);
      setIsFocused(false);
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="text-sm font-medium">
          {label}
        </label>
      )}
      <Popover open={open} onOpenChange={(newOpen) => {
        setOpen(newOpen);
        if (!newOpen) {
          setIsFocused(false);
        }
      }}>
        <PopoverTrigger asChild>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              ref={inputRef}
              value={inputValue}
              onChange={(e) => handleInputChange(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={handleInputFocus}
              onBlur={handleInputBlur}
              placeholder={placeholder}
              className={cn("pl-10", className)}
              maxLength={3}
              pattern="[A-Za-z]{3}"
              title="Please enter a 3-letter airport code."
            />
          </div>
        </PopoverTrigger>
        <PopoverContent 
          ref={popoverRef}
          className="w-[500px] p-0" 
          align="start"
          onOpenAutoFocus={(e) => e.preventDefault()}
        >
          <Command className="rounded-2xl">
            <div className="flex items-center px-4 py-3 bg-gradient-to-r from-blue-50 to-purple-50 border-b">
              <Search className="h-5 w-5 text-blue-600 mr-3" />
              <CommandInput 
                placeholder="Search airports, cities, countries, or codes..." 
                value={inputValue}
                onValueChange={setInputValue}
                className="h-12 border-0 bg-transparent focus:ring-0 text-base"
                onFocus={(e) => e.stopPropagation()}
              />
            </div>
            <CommandList className="max-h-[400px]">
              <CommandEmpty>
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="h-8 w-8 text-blue-600" />
                  </div>
                  <p className="text-lg font-semibold text-slate-700 mb-2">No airports found</p>
                  <p className="text-sm text-slate-500 mb-4">Try searching by city, country, or airport code</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">Try: "New York"</span>
                    <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">Try: "JFK"</span>
                    <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">Try: "France"</span>
                  </div>
                </div>
              </CommandEmpty>
              <CommandGroup>
                {inputValue.length === 0 && (
                  <div className="px-4 py-4 text-sm font-bold text-slate-800 bg-gradient-to-r from-slate-50 to-slate-100 border-b flex items-center gap-3">
                    <Globe className="h-5 w-5 text-blue-600" />
                    <span>Popular Airports</span>
                    <div className="ml-auto text-xs text-slate-500 bg-white px-2 py-1 rounded-full">
                      {popularAirports.length} airports
                    </div>
                  </div>
                )}
                {inputValue.length > 0 && (
                  <div className="px-4 py-4 text-sm font-bold text-slate-800 bg-gradient-to-r from-blue-50 to-purple-50 border-b flex items-center gap-3">
                    <Search className="h-5 w-5 text-blue-600" />
                    <span>Search Results</span>
                    <div className="ml-auto text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                      {filteredAirports.length} found
                    </div>
                  </div>
                )}
                {filteredAirports.map((airport, index) => (
                  <CommandItem
                    key={airport.code}
                    value={`${airport.code} ${airport.name} ${airport.city} ${airport.country}`}
                    onSelect={() => handleSelect(airport)}
                    className="flex items-center gap-4 p-4 cursor-pointer hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-200 border-b border-slate-100 last:border-b-0"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateX(4px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    <div className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex-shrink-0 shadow-lg">
                      <Plane className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-bold text-2xl text-slate-800">{airport.code}</span>
                        <span className="text-sm text-slate-400">•</span>
                        <span className="text-lg font-bold text-slate-700">{airport.city}</span>
                        <span className="text-xs bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 px-3 py-1 rounded-full font-medium">
                          {airport.region}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 truncate mb-2 font-medium">
                        {airport.name}
                      </p>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-slate-500 font-medium">{airport.country}</span>
                        <span className="text-xs text-slate-300">•</span>
                        <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full font-medium">
                          {airport.countryCode}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                      {airport.code === inputValue.toUpperCase() && (
                        <div className="w-4 h-4 bg-green-500 rounded-full flex-shrink-0 shadow-sm flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      )}
                      <span className="text-xs text-slate-400 font-medium">#{index + 1}</span>
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
            {/* Footer with search tips */}
            <div className="px-4 py-3 bg-gradient-to-r from-slate-50 to-slate-100 border-t rounded-b-2xl">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Search className="h-3 w-3" />
                    Search by code, city, or country
                  </span>
                  <span className="flex items-center gap-1">
                    <Globe className="h-3 w-3" />
                    {airports.length} airports worldwide
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <kbd className="px-2 py-1 bg-white border border-slate-200 rounded text-xs">Enter</kbd>
                  <span>to select</span>
                  <kbd className="px-2 py-1 bg-white border border-slate-200 rounded text-xs">Esc</kbd>
                  <span>to close</span>
                </div>
              </div>
            </div>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}


