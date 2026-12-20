import { useTheme } from "@/shared/lib/theme/use-theme";
import { Button } from "@/shared/ui/button";

export function ThemePreview() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="space-y-4">
      <p>Current theme: {theme}</p>

      <div className="flex gap-2">
        <Button onClick={() => setTheme("light")}>Light</Button>

        <Button onClick={() => setTheme("dark")}>Dark</Button>

        <Button onClick={() => setTheme("system")}>System</Button>
      </div>
    </div>
  );
}
