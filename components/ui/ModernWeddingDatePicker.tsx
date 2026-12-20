"use client";

import React, { useState, useRef, useEffect } from "react";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X } from "lucide-react";

interface ModernWeddingDatePickerProps {
  value: string; // ISO date string "YYYY-MM-DD" or empty ""
  onChange: (val: string) => void;
  placeholder?: string;
}

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export default function ModernWeddingDatePicker({
  value,
  onChange,
  placeholder = "Select your wedding date"
}: ModernWeddingDatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const nativeInputRef = useRef<HTMLInputElement>(null);

  // Parse initial view year and month
  const initialDate = value ? new Date(value) : new Date(2026, 8, 1);
  const [viewYear, setViewYear] = useState(
    isNaN(initialDate.getFullYear()) ? 2026 : initialDate.getFullYear()
  );
  const [viewMonth, setViewMonth] = useState(
    isNaN(initialDate.getMonth()) ? 8 : initialDate.getMonth()
  );

  // Close popover when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Sync view when value changes
  useEffect(() => {
    if (value) {
      const d = new Date(value);
      if (!isNaN(d.getTime())) {
        setViewYear(d.getFullYear());
        setViewMonth(d.getMonth());
      }
    }
  }, [value]);

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((prev) => prev - 1);
    } else {
      setViewMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((prev) => prev + 1);
    } else {
      setViewMonth((prev) => prev + 1);
    }
  };

  const handleSelectDay = (day: number) => {
    const formattedMonth = String(viewMonth + 1).padStart(2, "0");
    const formattedDay = String(day).padStart(2, "0");
    const iso = `${viewYear}-${formattedMonth}-${formattedDay}`;
    onChange(iso);
    setIsOpen(false);
  };

  // Format display text for trigger button
  const formatDisplay = (val: string) => {
    if (!val) return "";
    try {
      const parts = val.split("-");
      if (parts.length === 3) {
        const y = parseInt(parts[0], 10);
        const m = parseInt(parts[1], 10) - 1;
        const d = parseInt(parts[2], 10);
        const dateObj = new Date(y, m, d);
        if (!isNaN(dateObj.getTime())) {
          return dateObj.toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
            year: "numeric"
          });
        }
      }
      return val;
    } catch {
      return val;
    }
  };

  // Generate calendar days for current month
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayWeekday = new Date(viewYear, viewMonth, 1).getDay();

  // Selected date components
  let selectedYear = -1;
  let selectedMonth = -1;
  let selectedDay = -1;
  if (value) {
    const parts = value.split("-");
    if (parts.length === 3) {
      selectedYear = parseInt(parts[0], 10);
      selectedMonth = parseInt(parts[1], 10) - 1;
      selectedDay = parseInt(parts[2], 10);
    }
  }

  return (
    <div className="relative w-full z-30" ref={containerRef}>
      {/* Trigger Button with Calendar Icon & Formatted Date */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full px-4 py-3 rounded-2xl border text-xs text-left transition-all flex items-center justify-between cursor-pointer group shadow-xs ${
          isOpen
            ? "bg-white border-[#B49A4E] ring-4 ring-[#B49A4E]/15"
            : value
            ? "bg-white border-[#B49A4E]/60 hover:border-[#B49A4E]"
            : "bg-[#FAF8F5] hover:bg-white border-[#E5DEC9] hover:border-[#B49A4E]/60"
        }`}
      >
        <div className="flex items-center gap-2.5 truncate">
          <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
            value ? "bg-[#B49A4E]/15 text-[#B49A4E]" : "bg-[#FAF6EE] text-[#5F6150] group-hover:text-[#B49A4E]"
          }`}>
            <CalendarIcon className="w-4 h-4" />
          </div>
          <span className={`truncate text-xs ${value ? "font-bold text-[#2D2F28]" : "text-[#5F6150]/60 font-normal"}`}>
            {value ? formatDisplay(value) : placeholder}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 pl-2">
          {value && (
            <span
              onClick={(e) => {
                e.stopPropagation();
                onChange("");
              }}
              title="Clear date"
              className="p-1 rounded-full text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </span>
          )}
          <span className="text-[10px] text-[#5F6150] font-mono bg-[#FAF6EE] group-hover:bg-[#B49A4E]/15 group-hover:text-[#B49A4E] px-2.5 py-0.5 rounded-full transition-colors border border-[#E5DEC9]/60">
            {isOpen ? "Close" : "Pick Date"}
          </span>
        </div>
      </button>

      {/* Hidden Native Input */}
      <input
        ref={nativeInputRef}
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="sr-only"
        tabIndex={-1}
      />

      {/* Interactive Calendar Popover Dropdown - High Z-Index & No Preset Chips */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 sm:right-auto sm:w-[320px] mt-2 z-[100] bg-white rounded-3xl border border-[#E5DEC9] shadow-2xl p-4 sm:p-5 space-y-3.5 animate-in fade-in zoom-in-95 duration-150">
          
          {/* Month & Year Navigation */}
          <div className="flex items-center justify-between pb-1">
            <button
              type="button"
              onClick={handlePrevMonth}
              className="p-1.5 rounded-xl hover:bg-[#FAF6EE] text-[#5F6150] transition-colors cursor-pointer"
              title="Previous Month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              <select
                value={viewMonth}
                onChange={(e) => setViewMonth(parseInt(e.target.value, 10))}
                className="font-bold text-xs text-[#2D2F28] bg-[#FAF6EE] hover:bg-white px-2.5 py-1 rounded-lg border border-[#E5DEC9] cursor-pointer focus:outline-none focus:border-[#B49A4E]"
              >
                {MONTH_NAMES.map((m, idx) => (
                  <option key={m} value={idx}>{m}</option>
                ))}
              </select>

              <select
                value={viewYear}
                onChange={(e) => setViewYear(parseInt(e.target.value, 10))}
                className="font-bold text-xs text-[#2D2F28] bg-[#FAF6EE] hover:bg-white px-2.5 py-1 rounded-lg border border-[#E5DEC9] cursor-pointer focus:outline-none focus:border-[#B49A4E]"
              >
                {[2026, 2027, 2028, 2029].map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleNextMonth}
              className="p-1.5 rounded-xl hover:bg-[#FAF6EE] text-[#5F6150] transition-colors cursor-pointer"
              title="Next Month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Weekday Labels */}
          <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-[#5F6150] uppercase border-t border-[#E5DEC9]/60 pt-2">
            {WEEKDAYS.map((w) => (
              <span key={w} className="py-0.5">{w}</span>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1 text-center text-xs">
            {/* Empty slots for first day offset */}
            {Array.from({ length: firstDayWeekday }).map((_, i) => (
              <div key={`empty-${i}`} className="w-8 h-8" />
            ))}

            {/* Days in Month */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const isSelected =
                viewYear === selectedYear &&
                viewMonth === selectedMonth &&
                day === selectedDay;

              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => handleSelectDay(day)}
                  className={`w-8 h-8 rounded-xl font-bold flex items-center justify-center transition-all cursor-pointer mx-auto text-xs ${
                    isSelected
                      ? "bg-[#B49A4E] text-white shadow-md shadow-[#B49A4E]/30 font-black scale-105"
                      : "hover:bg-[#FAF6EE] hover:text-[#B49A4E] text-[#2D2F28]"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {/* Footer Controls */}
          <div className="flex items-center justify-between border-t border-[#E5DEC9]/60 pt-2.5 text-xs">
            <button
              type="button"
              onClick={() => {
                onChange("");
                setIsOpen(false);
              }}
              className="text-[#5F6150] hover:text-rose-600 font-semibold cursor-pointer text-[11px]"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-4 py-1.5 rounded-xl bg-[#B49A4E] hover:bg-[#9E843D] text-white font-bold text-xs shadow cursor-pointer transition-colors"
            >
              Done
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
