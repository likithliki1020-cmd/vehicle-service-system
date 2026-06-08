"use client";

import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

interface SlotPickerProps {
  selectedDate: Date | null;
  selectedSlot: string;
  onDateChange: (date: Date) => void;
  onSlotChange: (slot: string) => void;
}

export function SlotPicker({ selectedDate, selectedSlot, onDateChange, onSlotChange }: SlotPickerProps) {
  const [weekOffset, setWeekOffset] = useState(0);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + weekOffset * 7 + i);
    return d;
  });

  const slots = useQuery(
    api.bookings.getAvailableSlots,
    selectedDate ? { date: selectedDate.getTime() } : "skip"
  );

  return (
    <div className="space-y-3">
      <Label>Select Date & Time</Label>

      {/* Week navigation */}
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={() => setWeekOffset((w) => w - 1)}
          disabled={weekOffset <= 0}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <div className="flex-1 grid grid-cols-7 gap-1">
          {weekDays.map((day) => {
            const isSelected = selectedDate?.toDateString() === day.toDateString();
            const isPast = day < today;
            return (
              <button
                key={day.toISOString()}
                type="button"
                disabled={isPast}
                onClick={() => onDateChange(day)}
                className={cn(
                  "flex flex-col items-center rounded-lg p-2 text-xs transition-colors",
                  isPast ? "opacity-30 cursor-not-allowed" : "hover:bg-muted cursor-pointer",
                  isSelected ? "bg-primary text-primary-foreground hover:bg-primary" : ""
                )}
              >
                <span className="font-medium">
                  {day.toLocaleDateString("en", { weekday: "short" })}
                </span>
                <span className="text-lg font-bold leading-none mt-0.5">{day.getDate()}</span>
              </button>
            );
          })}
        </div>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={() => setWeekOffset((w) => w + 1)}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Time slots */}
      {selectedDate && (
        <div className="grid grid-cols-5 gap-2">
          {(slots ?? []).map(({ slot, available }) => (
            <button
              key={slot}
              type="button"
              disabled={!available}
              onClick={() => onSlotChange(slot)}
              className={cn(
                "rounded-lg border px-2 py-2 text-xs font-medium transition-colors",
                !available ? "opacity-30 cursor-not-allowed bg-muted" : "hover:border-primary cursor-pointer",
                selectedSlot === slot ? "bg-primary text-primary-foreground border-primary" : ""
              )}
            >
              {slot}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}