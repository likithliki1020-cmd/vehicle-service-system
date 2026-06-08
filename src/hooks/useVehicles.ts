import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

export function useVehicles() {
  const vehicles = useQuery(api.vehicles.myVehicles);
  const addVehicle = useMutation(api.vehicles.add);
  const updateVehicle = useMutation(api.vehicles.update);
  const removeVehicle = useMutation(api.vehicles.remove);

  return {
    vehicles: vehicles ?? [],
    isLoading: vehicles === undefined,
    addVehicle,
    updateVehicle,
    removeVehicle,
  };
}