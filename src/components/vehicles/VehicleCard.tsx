"use client";

import { Vehicle } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Car, Pencil, Trash2, Gauge } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface VehicleCardProps {
  vehicle: Vehicle;
  onEdit?: (vehicle: Vehicle) => void;
  onDelete?: (vehicleId: string) => void;
}

export function VehicleCard({ vehicle, onEdit, onDelete }: VehicleCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Car className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">
                {vehicle.year} {vehicle.make} {vehicle.model}
              </h3>
              <p className="text-sm text-muted-foreground">{vehicle.licensePlate}</p>
            </div>
          </div>
          {vehicle.color && (
            <Badge variant="secondary" className="capitalize">{vehicle.color}</Badge>
          )}
        </div>

        {vehicle.mileage && (
          <div className="flex items-center gap-1 mt-4 text-sm text-muted-foreground">
            <Gauge className="h-4 w-4" />
            <span>{vehicle.mileage.toLocaleString()} km</span>
          </div>
        )}

        <div className="flex items-center justify-between mt-4">
          <p className="text-xs text-muted-foreground">Added {formatDate(vehicle.createdAt)}</p>
          <div className="flex gap-2">
            {onEdit && (
              <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => onEdit(vehicle)}>
                <Pencil className="h-4 w-4" />
              </Button>
            )}
            {onDelete && (
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 text-destructive hover:text-destructive"
                onClick={() => onDelete(vehicle._id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}