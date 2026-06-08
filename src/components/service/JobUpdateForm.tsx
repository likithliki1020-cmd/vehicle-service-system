"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Loader2, Plus, X } from "lucide-react";

interface JobUpdateFormProps {
  job: any;
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
}

export function JobUpdateForm({ job, onSubmit, onCancel }: JobUpdateFormProps) {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    diagnosis: job.diagnosis ?? "",
    laborNotes: job.laborNotes ?? "",
    status: job.status,
  });
  const [parts, setParts] = useState<string[]>(job.partsReplaced ?? []);
  const [newPart, setNewPart] = useState("");

  const addPart = () => {
    if (newPart.trim()) {
      setParts([...parts, newPart.trim()]);
      setNewPart("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit({ ...form, partsReplaced: parts });
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1">
        <Label>Status</Label>
        <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="assigned">Assigned</SelectItem>
            <SelectItem value="in_progress">In Progress</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1">
        <Label>Diagnosis</Label>
        <Textarea
          placeholder="Describe the issue found..."
          value={form.diagnosis}
          onChange={(e) => setForm({ ...form, diagnosis: e.target.value })}
          rows={3}
        />
      </div>

      <div className="space-y-1">
        <Label>Parts Replaced</Label>
        <div className="flex gap-2">
          <Input
            placeholder="e.g. Oil filter"
            value={newPart}
            onChange={(e) => setNewPart(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addPart())}
          />
          <Button type="button" variant="outline" size="icon" onClick={addPart}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        {parts.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {parts.map((p, i) => (
              <span key={i} className="flex items-center gap-1 text-xs bg-muted rounded-full px-3 py-1">
                {p}
                <button type="button" onClick={() => setParts(parts.filter((_, j) => j !== i))}>
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-1">
        <Label>Labor Notes</Label>
        <Textarea
          placeholder="Work done, observations..."
          value={form.laborNotes}
          onChange={(e) => setForm({ ...form, laborNotes: e.target.value })}
          rows={2}
        />
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" className="flex-1" disabled={loading}>
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Save Update
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
}