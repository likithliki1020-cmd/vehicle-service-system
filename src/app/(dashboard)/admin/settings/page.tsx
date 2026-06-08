"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../../../convex/_generated/api";
import { PageHeader } from "@/components/shared/PageHeader";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import {
  Card, CardContent, CardDescription, CardHeader, CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Loader2, Plus, Pencil, ToggleLeft, ToggleRight } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { SERVICE_CATEGORIES } from "@/constants";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { formatCurrency } from "@/lib/utils";

interface ServiceFormState {
  name: string;
  description: string;
  category: string;
  estimatedDuration: string;
  basePrice: string;
}

const emptyForm: ServiceFormState = {
  name: "",
  description: "",
  category: "",
  estimatedDuration: "",
  basePrice: "",
};

export default function AdminSettingsPage() {
  const serviceTypes = useQuery(api.services.list);
  const createService = useMutation(api.services.create);
  const updateService = useMutation(api.services.update);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<ServiceFormState>(emptyForm);

  if (!serviceTypes) return <LoadingSpinner />;

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setOpen(true);
  };

  const openEdit = (svc: any) => {
    setEditing(svc);
    setForm({
      name: svc.name,
      description: svc.description,
      category: svc.category,
      estimatedDuration: String(svc.estimatedDuration),
      basePrice: String(svc.basePrice),
    });
    setOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        await updateService({
          serviceTypeId: editing._id,
          name: form.name,
          description: form.description,
          estimatedDuration: parseInt(form.estimatedDuration),
          basePrice: parseFloat(form.basePrice),
        });
        toast.success("Service updated");
      } else {
        await createService({
          name: form.name,
          description: form.description,
          category: form.category,
          estimatedDuration: parseInt(form.estimatedDuration),
          basePrice: parseFloat(form.basePrice),
        });
        toast.success("Service type created");
      }
      setOpen(false);
    } catch {
      toast.error("Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (svc: any) => {
    await updateService({ serviceTypeId: svc._id, isActive: !svc.isActive });
    toast.success(`Service ${svc.isActive ? "disabled" : "enabled"}`);
  };

  return (
    <div className="max-w-4xl">
      <PageHeader
        title="System Settings"
        description="Configure service types and platform settings."
      />

      {/* Service Types */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base font-medium">Service Types</CardTitle>
            <CardDescription>
              Manage the services available for booking.
            </CardDescription>
          </div>
          <Button size="sm" onClick={openCreate}>
            <Plus className="h-4 w-4 mr-1" /> Add Service
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {serviceTypes.map((svc) => (
              <div
                key={svc._id}
                className="flex items-center justify-between rounded-lg border p-4"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium text-sm">{svc.name}</p>
                    <Badge variant="secondary" className="text-xs capitalize">
                      {svc.category}
                    </Badge>
                    {!svc.isActive && (
                      <Badge variant="outline" className="text-xs text-muted-foreground">
                        Disabled
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground truncate">
                    {svc.description}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {svc.estimatedDuration} min · {formatCurrency(svc.basePrice)}
                  </p>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => openEdit(svc)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => toggleActive(svc)}
                  >
                    {svc.isActive ? (
                      <ToggleRight className="h-5 w-5 text-green-600" />
                    ) : (
                      <ToggleLeft className="h-5 w-5 text-muted-foreground" />
                    )}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Service Form Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Service" : "Add Service Type"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <Label>Service Name</Label>
              <Input
                placeholder="e.g. Full Service"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-1">
              <Label>Category</Label>
              <Select
                value={form.category}
                onValueChange={(v) => setForm({ ...form, category: v })}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {SERVICE_CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label>Description</Label>
              <Textarea
                placeholder="Brief description of the service..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={2}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label>Duration (minutes)</Label>
                <Input
                  type="number"
                  placeholder="60"
                  value={form.estimatedDuration}
                  onChange={(e) => setForm({ ...form, estimatedDuration: e.target.value })}
                  required
                  min={15}
                />
              </div>
              <div className="space-y-1">
                <Label>Base Price (₹)</Label>
                <Input
                  type="number"
                  placeholder="999"
                  value={form.basePrice}
                  onChange={(e) => setForm({ ...form, basePrice: e.target.value })}
                  required
                  min={0}
                />
              </div>
            </div>
            <Separator />
            <div className="flex gap-3">
              <Button type="submit" className="flex-1" disabled={saving}>
                {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {editing ? "Update" : "Create"}
              </Button>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}