"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast:
            "group rounded border border-ink/10 bg-porcelain text-ink font-body shadow-none",
          title: "text-sm font-medium text-ink",
          description: "text-sm text-smoke",
          actionButton: "bg-olive text-porcelain rounded-sm",
          cancelButton: "bg-transparent text-smoke rounded-sm",
          success: "border-olive/30",
          error: "border-destructive/40",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
export { toast } from "sonner";
