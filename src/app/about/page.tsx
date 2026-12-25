export default function AboutPage() {
  return (
    <div
      className="min-h-screen p-8"
      style={{ color: "var(--color-text-primary)" }}
    >
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">About Me</h1>
        <p className="text-lg" style={{ color: "var(--color-text-secondary)" }}>
          Passionate software developer with expertise in modern web
          technologies.
        </p>
      </div>
    </div>
  );
}
