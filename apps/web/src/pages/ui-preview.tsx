import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";

export function UiPreview() {
  return (
    <main className="min-h-screen bg-background p-8 text-foreground">
      <div className="mx-auto max-w-2xl space-y-8">
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Buttons</h2>

          <div className="flex flex-wrap gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Delete</Button>
            <Button disabled>Disabled</Button>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Inputs</h2>

          <div className="max-w-sm space-y-2">
            <Label htmlFor="email">Email address</Label>

            <Input id="email" type="email" placeholder="Enter your email" />
          </div>

          <div className="max-w-sm space-y-2">
            <Label htmlFor="invalid">Invalid input</Label>

            <Input
              id="invalid"
              aria-invalid="true"
              aria-describedby="invalid-message"
            />

            <p id="invalid-message" className="text-sm text-destructive">
              This field is required.
            </p>
          </div>

          <div className="max-w-sm space-y-2">
            <Label htmlFor="disabled">Disabled input</Label>
            <Input id="disabled" disabled />
          </div>
        </section>
      </div>
    </main>
  );
}
