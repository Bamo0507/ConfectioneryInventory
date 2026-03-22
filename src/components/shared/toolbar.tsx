"use client";

import { useTheme } from "next-themes";
import { IconSun, IconMoon, IconMenu2 } from "@tabler/icons-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function Toolbar() {
  const { theme, setTheme } = useTheme();

  return (
    <header className="flex h-12 shrink-0 items-center gap-2 border-b border-border bg-background/80 backdrop-blur-sm px-4">
      <SidebarTrigger className="-ml-1 text-muted-foreground hover:text-foreground">
        <IconMenu2 className="size-4" />
      </SidebarTrigger>
      <Separator orientation="vertical" className="h-4" />

      {/* Spacer */}
      <div className="flex-1" />

      {/* Theme toggle */}
      <Button
        variant="ghost"
        size="icon"
        className="size-8 text-muted-foreground hover:text-foreground"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        aria-label="Cambiar tema"
      >
        {theme === "dark" ? (
          <IconSun className="size-4" />
        ) : (
          <IconMoon className="size-4" />
        )}
      </Button>
    </header>
  );
}
