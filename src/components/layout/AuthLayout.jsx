import { MessageCircle, Paperclip, ShieldCheck, Users } from "lucide-react";

// AuthLayout is shared by the Login and Register pages.
// It keeps the branding panel and form card in one place so both pages
// do not have to repeat the same layout.
function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 lg:grid lg:grid-cols-2">
      {/* Left side: branding and a short introduction. It is hidden on small screens. */}
      <aside className="relative hidden overflow-hidden bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        {/* Soft decorative circles in the background. pointer-events-none means they cannot be clicked. */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-fuchsia-400/20 blur-3xl" />

        <div className="relative">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
              <MessageCircle size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight">PulseChat</span>
          </div>

          {/* Tagline */}
          <p className="mt-12 max-w-md text-4xl font-bold leading-tight">
            Conversations that feel close, wherever you are.
          </p>
          <p className="mt-4 max-w-md text-sm text-indigo-100">
            A clean and friendly place for private chats, group conversations,
            and sharing moments with the people who matter.
          </p>

          {/* Short feature list */}
          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <ShieldCheck size={18} />
              </span>
              Private and secure conversations
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <Users size={18} />
              </span>
              Group chats for teams and friends
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <Paperclip size={18} />
              </span>
              Share images, videos, and documents
            </li>
          </ul>
        </div>

        {/* Example chat bubbles make the panel feel like a real conversation. */}
        <div className="relative mt-8 space-y-3">
          <div className="max-w-xs rounded-2xl rounded-bl-md bg-white/10 px-4 py-3 text-sm backdrop-blur">
            Hey! Are you free for a quick chat?
          </div>
          <div className="ml-auto max-w-xs rounded-2xl rounded-br-md bg-white px-4 py-3 text-sm text-indigo-700 shadow-lg">
            Absolutely. I was just about to message you.
          </div>
        </div>

        <p className="relative mt-6 text-xs text-indigo-200">
          Frontend  · No real messages are sent
          Developed by Kh Parveg Hossain 
        </p>
      </aside>

      {/* Right side: the form area. */}
      <main className="flex min-h-screen items-center justify-center px-4 py-10 lg:min-h-0">
        <div className="w-full max-w-md">
          {/* Mobile logo because the branding panel is hidden on small screens. */}
          <div className="mb-8 flex items-center justify-center gap-3 lg:hidden">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-white">
              <MessageCircle size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              PulseChat
            </span>
          </div>

          {/* The white form card. */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20 sm:p-8">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {title}
            </h1>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              {subtitle}
            </p>

            {/* The page passes its form here. */}
            <div className="mt-6">{children}</div>
          </div>

          {/* The page passes its "switch page" link here. */}
          {footer && (
            <div className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
              {footer}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default AuthLayout;
