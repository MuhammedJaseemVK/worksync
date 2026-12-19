function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4">
      <section className="w-full max-w-md rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
        <h1 className="text-3xl font-bold">WorkSync</h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Real-Time Project & Team Management
        </p>

        <button
          type="button"
          className="mt-6 w-full rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Get started
        </button>
      </section>
    </main>
  );
}

export default App;
