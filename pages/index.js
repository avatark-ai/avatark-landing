export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-4xl font-bold text-gray-900">Welcome to AvatarK.ai 🚀</h1>
      <p className="mt-4 text-lg text-gray-600">
        Mythic worlds. Modern tech. Multiplayer hubs, stores, and quests — launching soon.
      </p>
      <div className="mt-6 flex gap-4">
        <a
          href="https://github.com/avatark-ai"
          className="px-4 py-2 rounded-lg bg-black text-white hover:bg-gray-800"
        >
          GitHub
        </a>
        <a
          href="mailto:hello@avatark.ai"
          className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
        >
          Contact
        </a>
      </div>
    </main>
  );
}
