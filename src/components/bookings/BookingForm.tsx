"use client";

import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useVehicles } from "@/hooks/useVehicles";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SlotPicker } from "./SlotPicker";
import { Loader2 } from "lucide-react";

interface BookingFormProps {
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
}

export function BookingForm({ onSubmit, onCancel }: BookingFormProps) {
  const { vehicles } = useVehicles();
  const serviceTypes = useQuery(api.services.list);
  const [loading, setLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [form, setForm] = useState({
    vehicleId: "",
    serviceTypeId: "",
    timeSlot: "",
    notes: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !form.timeSlot) return;
    setLoading(true);
    await onSubmit({
      vehicleId: form.vehicleId,
      serviceTypeId: form.serviceTypeId,
      scheduledDate: selectedDate.getTime(),
      timeSlot: form.timeSlot,
      notes: form.notes || undefined,
    });
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1">
        <Label>Vehicle</Label>
        <Select value={form.vehicleId} onValueChange={(v) => setForm({ ...form, vehicleId: v })} required>
          <SelectTrigger>
            <SelectValue placeholder="Select a vehicle" />
          </SelectTrigger>
          <SelectContent>
            {vehicles.map((v) => (
              <SelectItem key={v._id} value={v._id}>
                {v.year} {v.make} {v.model} — {v.licensePlate}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1">
        <Label>Service Type</Label>
        <Select value={form.serviceTypeId} onValueChange={(v) => setForm({ ...form, serviceTypeId: v })} required>
          <SelectTrigger>
            <SelectValue placeholder="Select a service" />
          </SelectTrigger>
          <SelectContent>
            {(serviceTypes ?? []).map((s) => (
              <SelectItem key={s._id} value={s._id}>
                {s.name} — ₹{s.basePrice}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <SlotPicker
        onDateChange={setSelectedDate}
        onSlotChange={(slot) => setForm({ ...form, timeSlot: slot })}
        selectedDate={selectedDate}
        selectedSlot={form.timeSlot}
      />

      <div className="space-y-1">
        <Label>Notes (optional)</Label>
        <Textarea
          placeholder="Any specific concerns or requests..."
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          rows={3}
        />
      </div>

      <div className="flex gap-3 pt-2">
        <Button
          type="submit"
          className="flex-1"
          disabled={loading || !form.vehicleId || !form.serviceTypeId || !form.timeSlot}
        >
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Confirm Booking
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
}