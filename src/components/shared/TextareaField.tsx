"use client";

import { useController, type Control, type FieldValues, type Path } from "react-hook-form";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface TextareaFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  rows?: number;
  className?: string;
}

export function TextareaField<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  disabled,
  required,
  rows = 3,
  className,
}: TextareaFieldProps<T>) {
  const {
    field,
    fieldState: { error },
  } = useController({ control, name });

  return (
    <div className={cn("space-y-1.5", className)}>
      <Label htmlFor={String(name)}>
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </Label>
      <Textarea
        id={String(name)}
        placeholder={placeholder}
        disabled={disabled}
        rows={rows}
        aria-invalid={!!error}
        className={cn(
          "resize-none",
          error && "border-destructive focus-visible:ring-destructive"
        )}
        {...field}
        value={field.value ?? ""}
      />
      {error && <p className="text-xs text-destructive">{error.message}</p>}
    </div>
  );
}
