import { Navbar } from "@/components/navbar";
import { Card } from "@/components/card";
import { Avatar } from "@/components/avatar";
import { Button } from "@/components/ui/button";

const sampleUsers = [
  { name: "Alice Johnson", role: "Director" },
  { name: "Brian Chen", role: "Producer" },
  { name: "Carmen Rivera", role: "Cinematographer" },
  { name: "David Park", role: "Editor" },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-10">
        <h1 className="mb-2 text-2xl font-bold text-action-primary">
          Component Demo
        </h1>
        <p className="mb-8 text-action-muted">
          Showcasing Avatar, Card, and Button components.
        </p>

        {/* Avatar sizes */}
        <section className="mb-10">
          <h2 className="mb-4 text-lg font-semibold">Avatars</h2>
          <div className="flex items-center gap-4">
            <Avatar name="Alice Johnson" size="sm" />
            <Avatar name="Brian Chen" size="md" />
            <Avatar name="Carmen Rivera" size="lg" />
          </div>
        </section>

        {/* Button variants */}
        <section className="mb-10">
          <h2 className="mb-4 text-lg font-semibold">Buttons</h2>
          <div className="flex flex-wrap items-center gap-3">
            <Button>Default</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
          </div>
        </section>

        {/* Cards with Avatars */}
        <section>
          <h2 className="mb-4 text-lg font-semibold">Team Cards</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sampleUsers.map((user) => (
              <Card key={user.name} hover>
                <div className="flex items-center gap-3">
                  <Avatar name={user.name} size="md" />
                  <div>
                    <p className="font-medium">{user.name}</p>
                    <p className="text-sm text-action-muted">{user.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
