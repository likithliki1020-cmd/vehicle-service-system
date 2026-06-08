"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Vehicle } from "@/types";
import { Loader2 } from "lucide-react";

interface VehicleFormProps {
  initial?: Vehicle | null;
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
}

export function VehicleForm({ initial, onSubmit, onCancel }: VehicleFormProps) {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    make: initial?.make ?? "",
    model: initial?.model ?? "",
    year: initial?.year?.toString() ?? "",
    licensePlate: initial?.licensePlate ?? "",
    color: initial?.color ?? "",
    mileage: initial?.mileage?.toString() ?? "",
    vin: initial?.vin ?? "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit({
      ...form,
      year: parseInt(form.year),
      mileage: form.mileage ? parseInt(form.mileage) : undefined,
    });
    setLoading(false);
  };

  const field = (id: keyof typeof form, label: string, type = "text", placeholder = "") => (
    <div className="space-y-1">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        placeholder={placeholder}
        value={form[id]}
        onChange={(e) => setForm({ ...form, [id]: e.target.value })}
        required={["make", "model", "year", "licensePlate"].includes(id)}
      />
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {field("make", "Make", "text", "Toyota")}
        {field("model", "Model", "text", "Corolla")}
      </div>
      <div className="grid grid-cols-2 gap-4">
        {field("year", "Year", "number", "2020")}
        {field("licensePlate", "License Plate", "text", "KA-01-AB-1234")}
      </div>
      <div className="grid grid-cols-2 gap-4">
        {field("color", "Color", "text", "White")}
        {field("mileage", "Mileage (km)", "number", "45000")}
      </div>
      {field("vin", "VIN (optional)", "text", "1HGBH41JXMN109186")}
      <div className="flex gap-3 pt-2">
        <Button type="submit" className="flex-1" disabled={loading}>
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {initial ? "Update" : "Add Vehicle"}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
}