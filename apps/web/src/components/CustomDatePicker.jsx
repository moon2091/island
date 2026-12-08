import React, { useState, useRef, useEffect } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function toIsoDate(year, monthIndex, day) {
  const m = String(monthIndex + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

function parseIsoDate(iso) {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split('-').map(Number);
  return { year: y, month: m - 1, day: d };
}

function getNextThursdayIso() {
  const now = new Date();
  const day = now.getDay(); // 0=Sun..4=Thu
  const diff = (4 - day + 7) % 7 || 7;
  const target = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diff);
  return toIsoDate(target.getFullYear(), target.getMonth(), target.getDate());
}

export function CustomDatePicker({ value, onChange, minDate }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const today = new Date();
  const todayIso = toIsoDate(today.getFullYear(), today.getMonth(), today.getDate());
  const effectiveMin = minDate || todayIso;

  const parsed = parseIsoDate(value) || {
    year: today.getFullYear(),
    month: today.getMonth(),
    day: today.getDate(),
  };

  const [viewYear, setViewYear] = useState(parsed.year);
  const [viewMonth, setViewMonth] = useState(parsed.month);

  useEffect(() => {
    const p = parseIsoDate(value);
    if (p) {
      setViewYear(p.year);
      setViewMonth(p.month);
    }
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const selectDate = (iso) => {
    if (iso < effectiveMin) return;
    onChange(iso);
    setOpen(false);
  };

  const displayLabel = parsed
    ? `${String(parsed.day).padStart(2, '0')} ${MONTHS[parsed.month].slice(0, 3)} ${parsed.year}`
    : 'Select Date';

  const nextThuIso = getNextThursdayIso();
  const showVictoryChip = effectiveMin <= '2026-12-16';

  return (
    <div ref={containerRef} className="relative">
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`w-full px-3.5 py-2.5 bg-white border-2 rounded-2xl text-sm font-extrabold text-nature-950 flex items-center justify-between gap-2 transition-all shadow-sm ${
          open
            ? 'border-olive-800 ring-2 ring-olive-800/20'
            : 'border-sand-300 hover:border-olive-700'
        }`}
      >
        <span className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-xl bg-terracotta-100 text-campfire flex items-center justify-center shrink-0">
            <CalendarIcon className="w-4 h-4" />
          </span>
          <span>{displayLabel}</span>
        </span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-campfire bg-terracotta-100/70 px-2 py-0.5 rounded-full">
          Change
        </span>
      </button>

      {/* 3D Floating Calendar Popover */}
      {open && (
        <div className="absolute left-0 right-0 sm:right-auto sm:w-[310px] mt-2 z-50 card-3d-widget rounded-[24px] p-4 animate-in fade-in zoom-in-95 duration-150">
          {/* Quick Pick Batch Chips */}
          <div className="flex flex-wrap items-center gap-1.5 mb-3 pb-3 border-b border-sand-200">
            <button
              type="button"
              onClick={() => selectDate(nextThuIso)}
              className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold transition-all flex items-center gap-1 ${
                value === nextThuIso
                  ? 'bg-olive-800 text-white shadow-sm'
                  : 'bg-sand-200/80 hover:bg-sand-300 text-nature-950'
              }`}
            >
              <Sparkles className="w-3 h-3 text-campfire" />
              <span>Next Weekend</span>
            </button>
            {showVictoryChip && (
              <button
                type="button"
                onClick={() => selectDate('2026-12-16')}
                className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold transition-all ${
                  value === '2026-12-16'
                    ? 'bg-campfire text-white shadow-sm'
                    : 'bg-terracotta-100 hover:bg-terracotta-200 text-terracotta-900'
                }`}
              >
                🇧🇩 16 Dec Batch
              </button>
            )}
          </div>

          {/* Month & Year Navigation */}
          <div className="flex items-center justify-between mb-3">
            <button
              type="button"
              onClick={prevMonth}
              aria-label="Previous month"
              className="w-8 h-8 rounded-xl btn-3d-ivory text-nature-950 flex items-center justify-center"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="font-serif font-extrabold text-sm text-nature-950">
              {MONTHS[viewMonth]} {viewYear}
            </div>
            <button
              type="button"
              onClick={nextMonth}
              aria-label="Next month"
              className="w-8 h-8 rounded-xl btn-3d-ivory text-nature-950 flex items-center justify-center"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-1 mb-1.5 text-center">
            {WEEKDAYS.map((wd) => (
              <div
                key={wd}
                className="text-[10px] font-extrabold uppercase tracking-wider text-stone-400 py-1"
              >
                {wd}
              </div>
            ))}
          </div>

          {/* Calendar Days Grid */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {Array.from({ length: firstWeekday }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1;
              const iso = toIsoDate(viewYear, viewMonth, day);
              const isDisabled = iso < effectiveMin;
              const isSelected = iso === value;
              const isToday = iso === todayIso;

              return (
                <button
                  key={iso}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => selectDate(iso)}
                  className={`h-8 w-full rounded-xl text-xs font-bold transition-all flex items-center justify-center ${
                    isSelected
                      ? 'bg-campfire text-white font-black shadow-md border-b-2 border-[#823922] scale-105'
                      : isDisabled
                      ? 'text-stone-300 cursor-not-allowed'
                      : isToday
                      ? 'bg-nature-100 text-olive-900 ring-1 ring-olive-700 font-extrabold hover:bg-olive-800 hover:text-white'
                      : 'text-nature-950 hover:bg-sand-200 font-semibold'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
