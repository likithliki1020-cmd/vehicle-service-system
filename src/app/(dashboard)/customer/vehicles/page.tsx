"use client";

import { useState } from "react";
import { useVehicles } from "@/hooks/useVehicles";
import { PageHeader } from "@/components/shared/PageHeader";
import { VehicleCard } from "@/components/vehicles/VehicleCard";
import { VehicleForm } from "@/components/vehicles/VehicleForm";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Car, Plus } from "lucide-react";
import { toast } from "sonner";
import { Vehicle } from "@/types";

export default function VehiclesPage() {
  const { vehicles, isLoading, addVehicle, updateVehicle, removeVehicle } = useVehicles();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Vehicle | null>(null);

  const handleDelete = async (vehicleId: string) => {
    if (!confirm("Remove this vehicle?")) return;
    try {
      await removeVehicle({ vehicleId: vehicleId as any });
      toast.success("Vehicle removed");
    } catch {
      toast.error("Failed to remove vehicle");
    }
  };

  if (isLoading) return <LoadingSpinner />;

  return (
    <div>
      <PageHeader
        title="My Vehicles"
        description="Manage your registered vehicles."
        action={
          <Button size="sm" onClick={() => { setEditing(null); setOpen(true); }}>
            <Plus className="h-4 w-4 mr-1" /> Add Vehicle
          </Button>
        }
      />

      {vehicles.length === 0 ? (
        <EmptyState
          icon={Car}
          title="No vehicles yet"
          description="Add your first vehicle to start booking services."
          action={
            <Button onClick={() => setOpen(true)}>
              <Plus className="h-4 w-4 mr-1" /> Add Vehicle
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {vehicles.map((v) => (
            <VehicleCard
              key={v._id}
              vehicle={v}
              onEdit={(veh) => { setEditing(veh); setOpen(true); }}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Vehicle" : "Add Vehicle"}</DialogTitle>
          </DialogHeader>
          <VehicleForm
            initial={editing}
            onSubmit={async (data) => {
              try {
                if (editing) {
                  await updateVehicle({ vehicleId: editing._id, ...data });
                  toast.success("Vehicle updated");
                } else {
                  await addVehicle(data);
                  toast.success("Vehicle added");
                }
                setOpen(false);
              } catch {
                toast.error("Something went wrong");
              }
            }}
            onCancel={() => setOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}