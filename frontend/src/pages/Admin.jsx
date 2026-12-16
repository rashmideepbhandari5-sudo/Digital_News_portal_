import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Photo from "../components/ui/Photo.jsx";
import { Icon } from "../components/ui/icons.jsx";
import Pagination from "../components/ui/Pagination.jsx";
import { photoUrl } from "../lib/images.js";
import { paginate } from "../lib/paginate.js";
import { signOut } from "../lib/session.js";

// Layout only for now: sample data, nothing is saved and there is no login check yet.
const SAMPLE_STORIES = [
  { id: 1, title: "City council approves new cycling lanes downtown", author: "Priya Nair", section: "Politics", date: "Dec 10, 2026", status: "pending", photo: "1529107386315-e1a2ed48a620", body: "The council voted 9 to 4 to add protected cycling lanes on three downtown streets. Supporters say the lanes will cut traffic injuries, while some shop owners worry about lost parking. Work is expected to start in the spring." },
  { id: 2, title: "Local team wins regional youth championship", author: "Jonas Weber", section: "Sports", date: "Dec 9, 2026", status: "pending", photo: "1579952363873-27f3bade9f55", body: "A late goal in the final minute sealed the regional youth title for the home side. Coaches praised the players' discipline after a season with only one defeat. The squad now advances to the national round next month." },
  { id: 3, title: "Small shops see a boost from the weekend market", author: "Amina Yusuf", section: "Economy", date: "Dec 8, 2026", status: "pending", photo: "1611974789855-9c2a0a7236a3", body: "Traders report busier weekends since the market moved to the town square. Many say first-time customers then return during the week. The organisers plan to add a second market day if demand holds." },
  { id: 4, title: "Volunteers repaint the community library", author: "Leo Martins", section: "Social", date: "Dec 6, 2026", status: "approved", photo: "1593113598332-cd288d649433", body: "More than sixty volunteers gave up a weekend to repaint the reading rooms and repair shelving. The library says it will use the savings to extend its homework club hours." },
  { id: 5, title: "Transport budget debate moves to a second reading", author: "Priya Nair", section: "Politics", date: "Dec 4, 2026", status: "approved", photo: "1529107386315-e1a2ed48a620", body: "Members of parliament agreed to send the transport budget to a second reading after a long committee session. Amendments on rural bus routes are expected to be debated next week." },
  { id: 6, title: "Unverified claims about stadium closure", author: "Jonas Weber", section: "Sports", date: "Dec 2, 2026", status: "rejected", photo: "1461896836934-ffe607ba8211", body: "A social media post claimed the city stadium would close for the season. The venue manager said no such decision had been made, and the story was removed pending a correction." },
  { id: 7, title: "Hiring picks up across regional manufacturers", author: "Amina Yusuf", section: "Economy", date: "Dec 1, 2026", status: "pending", photo: "1460925895917-afdab827c52f", body: "Factories in the region added jobs for a third month in a row, according to a survey of employers. Managers say new export orders are behind the hiring, with training places offered to school leavers." },
  { id: 8, title: "Marathon route changes announced for spring race", author: "Jonas Weber", section: "Sports", date: "Nov 30, 2026", status: "approved", photo: "1461896836934-ffe607ba8211", body: "Organisers moved the finish line to the riverside park to ease crowding in the old town. Runners will pass two new water stations, and road closures will be published two weeks before the event." },
  { id: 9, title: "Night classes expand at the adult education centre", author: "Leo Martins", section: "Social", date: "Nov 28, 2026", status: "approved", photo: "1509062522246-3755977927d7", body: "The centre is adding evening courses in digital skills and languages after a record number of sign-ups. Childcare will be available for parents attending the late sessions." },
  { id: 10, title: "Committee seeks public comment on housing plan", author: "Priya Nair", section: "Politics", date: "Nov 26, 2026", status: "pending", photo: "1529107386315-e1a2ed48a620", body: "A planning committee opened a six-week consultation on a proposal for 1,200 new homes. Residents can submit feedback online or at two public meetings in January." },
  { id: 11, title: "Neighbourhood food bank reaches record donations", author: "Amina Yusuf", section: "Social", date: "Nov 24, 2026", status: "approved", photo: "1593113598332-cd288d649433", body: "Local shops and schools helped the food bank collect more than a tonne of supplies in one week. Volunteers say demand has also grown, and they are asking for fresh produce and baby items." },
  { id: 12, title: "Retail sales dip as shoppers wait for discounts", author: "Leo Martins", section: "Economy", date: "Nov 22, 2026", status: "rejected", photo: "1611974789855-9c2a0a7236a3", body: "Early figures suggest shoppers held back spending ahead of promotions. The draft was returned because it relied on a single unnamed source." },
];

const SAMPLE_USERS = [
  { id: 1, name: "Priya Nair", email: "priya@example.com", phone: "+1 555 010 2211", role: "User", joined: "Nov 2, 2026" },
  { id: 2, name: "Jonas Weber", email: "jonas@example.com", phone: "+1 555 010 3322", role: "User", joined: "Nov 14, 2026" },
  { id: 3, name: "Amina Yusuf", email: "amina@example.com", phone: "+1 555 010 4433", role: "User", joined: "Nov 21, 2026" },
  { id: 4, name: "Leo Martins", email: "leo@example.com", phone: "+1 555 010 5544", role: "User", joined: "Dec 1, 2026" },
  { id: 5, name: "Site Admin", email: "admin@example.com", phone: "+1 555 010 0000", role: "Admin", joined: "Oct 1, 2026" },
  { id: 6, name: "Maria Santos", email: "maria@example.com", phone: "+1 555 010 6655", role: "User", joined: "Dec 3, 2026" },
  { id: 7, name: "David Chen", email: "david@example.com", phone: "+1 555 010 7766", role: "User", joined: "Dec 5, 2026" },
  { id: 8, name: "Fatima Khan", email: "fatima@example.com", phone: "+1 555 010 8877", role: "User", joined: "Dec 7, 2026" },
  { id: 9, name: "Oliver Brown", email: "oliver@example.com", phone: "+1 555 010 9988", role: "User", joined: "Dec 9, 2026" },
];

const TABS = [
  { id: "overview", label: "Overview", icon: "grid" },
  { id: "stories", label: "Stories", icon: "file" },
  { id: "users", label: "Users", icon: "user" },
];

const SECTIONS = ["Sports", "Politics", "Economy", "Social"];
const ADMIN_PAGE_SIZE = 5;

// Full class names (no string building) so Tailwind can see them.
const SECTION_PILL = {
  Sports: "bg-sky-50 text-sky-700 ring-sky-200",
  Politics: "bg-violet-50 text-violet-700 ring-violet-200",
  Economy: "bg-teal-50 text-teal-700 ring-teal-200",
  Social: "bg-rose-50 text-rose-700 ring-rose-200",
};
const SECTION_BAR = { Sports: "bg-sky-500", Politics: "bg-violet-500", Economy: "bg-teal-500", Social: "bg-rose-500" };
const AVATARS = ["bg-sky-600", "bg-violet-600", "bg-teal-600", "bg-rose-600", "bg-slate-800"];

const STATUS_PILL = {
  pending: "bg-amber-50 text-amber-700 ring-amber-200",
  approved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  rejected: "bg-red-50 text-red-700 ring-red-200",
};
const STATUS_DOT = { pending: "bg-amber-500", approved: "bg-emerald-500", rejected: "bg-red-500" };

const TH = "px-5 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500";
const TD = "px-5 py-4 text-sm text-slate-600";
const SELECT =
  "cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-ink outline-none transition hover:border-slate-300 focus:border-ink focus:ring-4 focus:ring-slate-100";
const INPUT =
  "rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm outline-none focus:border-ink focus:ring-2 focus:ring-slate-200";

function Pill({ classes, children }) {
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${classes}`}>{children}</span>;
}

function StatusPill({ status }) {
  return (
    <Pill classes={STATUS_PILL[status]}>
      <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[status]}`} />
      <span className="capitalize">{status}</span>
    </Pill>
  );
}

function Avatar({ name, id, className = "h-10 w-10 text-sm" }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-full font-bold uppercase text-white ${AVATARS[id % AVATARS.length]} ${className}`}>
      {name.slice(0, 1)}
    </span>
  );
}

function Stat({ label, value, icon, note, tint }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <span className={`grid h-11 w-11 place-items-center rounded-xl ${tint}`}>
          <Icon name={icon} size={22} />
        </span>
      </div>
      <p className="mt-3 text-3xl font-extrabold tracking-tight text-ink">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{note}</p>
    </div>
  );
}

function IconButton({ label, icon, onClick, tone = "default" }) {
  const color =
    tone === "danger"
      ? "text-red-600 hover:bg-red-50"
      : tone === "good"
        ? "text-emerald-700 hover:bg-emerald-50"
        : "text-slate-500 hover:bg-slate-100 hover:text-ink";
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      className={`grid h-9 w-9 cursor-pointer place-items-center rounded-lg transition ${color}`}
    >
      <Icon name={icon} size={18} />
    </button>
  );
}

function Card({ title, subtitle, action, children }) {
  return (
    <section className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
        <div>
          <h2 className="text-base font-extrabold text-ink">{title}</h2>
          {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export default function Admin() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("overview");
  const [stories, setStories] = useState(SAMPLE_STORIES);
  const [users, setUsers] = useState(SAMPLE_USERS);
  const [filter, setFilter] = useState("all");
  const [section, setSection] = useState("all");
  const [sort, setSort] = useState("newest");
  const [q, setQ] = useState("");
  const [uq, setUq] = useState("");
  const [storyPage, setStoryPage] = useState(1);
  const [userPage, setUserPage] = useState(1);
  const [previewId, setPreviewId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState({ name: "", email: "", phone: "" });
  const [userError, setUserError] = useState("");

  // Changing a filter or search always goes back to the first page.
  const refilter = (setter, value) => {
    setter(value);
    setStoryPage(1);
  };
  function logout() {
    signOut();
    navigate("/");
  }

  const count = (status) => stories.filter((s) => s.status === status).length;
  const setStatus = (id, status) => setStories(stories.map((s) => (s.id === id ? { ...s, status } : s)));
  const removeStory = (id) => window.confirm("Delete this story?") && setStories(stories.filter((s) => s.id !== id));
  const removeUser = (id) => window.confirm("Delete this user?") && setUsers(users.filter((u) => u.id !== id));

  function startEdit(u) {
    setEditingId(u.id);
    setDraft({ name: u.name, email: u.email, phone: u.phone });
    setUserError("");
  }

  function saveUser(id) {
    const email = draft.email.trim();
    if (draft.name.trim().length < 2) return setUserError("Enter a name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setUserError("Enter a valid email address.");
    if (users.some((u) => u.id !== id && u.email === email)) return setUserError("That email is already used by another user.");
    if (!/^[+\d\s()-]{7,20}$/.test(draft.phone.trim())) return setUserError("Enter a valid phone number.");
    setUsers(users.map((u) => (u.id === id ? { ...u, name: draft.name.trim(), email, phone: draft.phone.trim() } : u)));
    setEditingId(null);
    setUserError("");
  }

  const term = q.trim().toLowerCase();
  const shown = stories
    .filter(
      (s) =>
        (filter === "all" || s.status === filter) &&
        (section === "all" || s.section === section) &&
        (!term || (s.title + " " + s.author).toLowerCase().includes(term)),
    )
    .sort((a, b) => (sort === "newest" ? 1 : -1) * (Date.parse(b.date) - Date.parse(a.date)));
  const hasFilters = filter !== "all" || section !== "all" || sort !== "newest" || q !== "";

  const userTerm = uq.trim().toLowerCase();
  const shownUsers = users.filter((u) => !userTerm || (u.name + " " + u.email + " " + u.phone).toLowerCase().includes(userTerm));
  const storyData = paginate(shown, storyPage, ADMIN_PAGE_SIZE);
  const userData = paginate(shownUsers, userPage, ADMIN_PAGE_SIZE);
  const preview = stories.find((s) => s.id === previewId);
  const pending = stories.filter((s) => s.status === "pending");

  // While the preview is open: Escape closes it and the page behind it stays still.
  useEffect(() => {
    if (previewId === null) return;
    const onKey = (e) => e.key === "Escape" && setPreviewId(null);
    const pageOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // the page behind does not scroll
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = pageOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [previewId]);

  function storyActions(s) {
    return (
      <div className="flex justify-end gap-0.5">
        <IconButton label="Preview" icon="eye" onClick={() => setPreviewId(s.id)} />
        {s.status !== "approved" && <IconButton label="Approve" icon="check" tone="good" onClick={() => setStatus(s.id, "approved")} />}
        {s.status !== "rejected" && <IconButton label="Reject" icon="x" onClick={() => setStatus(s.id, "rejected")} />}
        <IconButton label="Delete" icon="trash" tone="danger" onClick={() => removeStory(s.id)} />
      </div>
    );
  }

  function userActions(u) {
    return (
      <div className="flex justify-end gap-0.5">
        {editingId === u.id ? (
          <>
            <IconButton label="Save" icon="check" tone="good" onClick={() => saveUser(u.id)} />
            <IconButton label="Cancel" icon="x" onClick={() => setEditingId(null)} />
          </>
        ) : (
          <IconButton label="Edit" icon="edit" onClick={() => startEdit(u)} />
        )}
        <IconButton label="Delete" icon="trash" tone="danger" onClick={() => removeUser(u.id)} />
      </div>
    );
  }

  const searchBox = (value, onChange, placeholder, label) => (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <Icon name="search" size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition hover:border-slate-300 focus:border-ink focus:ring-4 focus:ring-slate-100"
      />
    </label>
  );

  return (
    <div className="-mb-16 grid min-h-[calc(100vh-4rem)] bg-slate-50 lg:grid-cols-[17rem_1fr]">
      {/* Sidebar (a top bar on small screens) */}
      <aside className="relative overflow-hidden bg-linear-to-b from-slate-900 via-slate-900 to-slate-800 text-white lg:sticky lg:top-16 lg:flex lg:h-[calc(100vh-4rem)] lg:flex-col">
        <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-accent/25 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-20 -right-16 h-56 w-56 rounded-full bg-sky-500/10 blur-3xl" aria-hidden="true" />

        {/* Brand */}
        <div className="relative flex items-center justify-between gap-3 px-4 py-4 lg:px-6 lg:py-7">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-white shadow-lg shadow-accent/30">
              <Icon name="shield" size={22} />
            </span>
            <div>
              <p className="text-base font-extrabold leading-tight tracking-tight">Control panel</p>
              <p className="text-xs font-medium text-slate-400">Digital News Portal</p>
            </div>
          </div>
          <button
            type="button"
            onClick={logout}
            aria-label="Log out"
            title="Log out"
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-xl bg-white/10 text-slate-200 transition hover:bg-white/20 hover:text-white lg:hidden"
          >
            <Icon name="logout" size={18} />
          </button>
        </div>

        {/* Menu */}
        <p className="relative hidden px-6 pb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 lg:block">Menu</p>
        <nav aria-label="Admin" className="relative flex gap-1.5 overflow-x-auto px-3 pb-3 lg:block lg:space-y-1.5 lg:px-4 lg:pb-0">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                aria-current={active ? "page" : undefined}
                className={`group flex shrink-0 cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition lg:w-full ${
                  active ? "bg-white text-ink shadow-lg shadow-black/20" : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span
                  className={`grid h-8 w-8 place-items-center rounded-lg transition ${
                    active ? "bg-accent text-white" : "bg-white/10 text-slate-300 group-hover:bg-white/15 group-hover:text-white"
                  }`}
                >
                  <Icon name={t.icon} size={17} />
                </span>
                {t.label}
                {t.id === "stories" && pending.length > 0 && (
                  <span className="ml-auto rounded-full bg-accent px-2 py-0.5 text-xs font-bold text-white">{pending.length}</span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Shortcuts (desktop) */}
        <div className="relative mt-6 hidden px-4 lg:block">
          <p className="px-2 pb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">Shortcuts</p>
          <Link to="/write" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/10">
              <Icon name="plus" size={17} />
            </span>
            Write a story
          </Link>
          <Link to="/" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/10">
              <Icon name="chevronLeft" size={17} />
            </span>
            Back to site
          </Link>
        </div>

        {/* Profile and log out (desktop) */}
        <div className="relative mt-auto hidden p-4 lg:block">
          <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
            <div className="flex items-center gap-3">
              <Avatar name="Site Admin" id={4} className="h-11 w-11 text-sm ring-2 ring-white/20" />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold">Site Admin</p>
                <p className="truncate text-xs text-slate-400">admin@example.com</p>
              </div>
            </div>
            <button
              type="button"
              onClick={logout}
              className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-accent"
            >
              <Icon name="logout" size={17} /> Log out
            </button>
          </div>
        </div>
      </aside>

      <div className="min-w-0 p-4 sm:p-6 lg:p-8">
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{TABS.find((t) => t.id === tab).label}</h1>
        <p className="mt-1 text-sm text-slate-500">Review stories and manage the people who write them.</p>

        {tab === "overview" && (
          <div className="mt-6 space-y-6">
            <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-slate-900 via-slate-800 to-slate-700 p-6 text-white shadow-sm sm:p-8">
              <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full bg-accent/30 blur-3xl" aria-hidden="true" />
              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-soft">Today</p>
                  <h2 className="mt-2 text-xl font-extrabold sm:text-2xl">
                    {pending.length > 0
                      ? `${pending.length} ${pending.length === 1 ? "story needs" : "stories need"} your review`
                      : "You're all caught up"}
                  </h2>
                  <p className="mt-1 text-sm text-slate-300">Approve good stories so they go live, and reject the rest.</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFilter("pending");
                    setStoryPage(1);
                    setTab("stories");
                  }}
                  className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-slate-100"
                >
                  Review stories
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 xl:grid-cols-4">
              <Stat label="Total stories" value={stories.length} icon="file" note="Across all sections" tint="bg-sky-50 text-sky-600" />
              <Stat label="Pending review" value={count("pending")} icon="eye" note="Waiting for a decision" tint="bg-amber-50 text-amber-600" />
              <Stat label="Approved" value={count("approved")} icon="check" note="Live on the site" tint="bg-emerald-50 text-emerald-600" />
              <Stat label="Users" value={users.length} icon="user" note="Registered accounts" tint="bg-violet-50 text-violet-600" />
            </div>

            <div className="grid gap-6 xl:grid-cols-3">
              <div className="xl:col-span-2">
                <Card
                  title="Awaiting review"
                  subtitle="Newest submissions first"
                  action={
                    <button type="button" onClick={() => setTab("stories")} className="cursor-pointer text-sm font-semibold text-accent hover:underline">
                      View all
                    </button>
                  }
                >
                  {pending.length > 0 ? (
                    <ul className="divide-y divide-slate-100">
                      {pending.map((s) => (
                        <li key={s.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center">
                          <div className="flex min-w-0 flex-1 items-center gap-4">
                            <Photo src={photoUrl(s.photo)} alt="" fallback="#e2e8f0" className="h-14 w-20 shrink-0 rounded-lg" />
                            <div className="min-w-0">
                              <p className="line-clamp-2 font-semibold text-ink">{s.title}</p>
                              <p className="mt-1 text-xs text-slate-500">
                                {s.author} · {s.date}
                              </p>
                            </div>
                          </div>
                          {storyActions(s)}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="px-5 py-10 text-center text-sm text-slate-500">Nothing is waiting for review.</p>
                  )}
                </Card>
              </div>

              <div className="space-y-6">
                <Card title="Stories by section">
                  <ul className="space-y-4 p-5">
                    {SECTIONS.map((name) => {
                      const n = stories.filter((s) => s.section === name).length;
                      return (
                        <li key={name}>
                          <div className="flex justify-between text-sm">
                            <span className="font-semibold text-ink">{name}</span>
                            <span className="text-slate-500">{n}</span>
                          </div>
                          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                            <div className={`h-full rounded-full ${SECTION_BAR[name]}`} style={{ width: `${stories.length ? (n / stories.length) * 100 : 0}%` }} />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </Card>

                <Card title="Newest users">
                  <ul className="divide-y divide-slate-100">
                    {[...users].reverse().slice(0, 3).map((u) => (
                      <li key={u.id} className="flex items-center gap-3 px-5 py-3.5">
                        <Avatar name={u.name} id={u.id} className="h-9 w-9 text-xs" />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-ink">{u.name}</p>
                          <p className="truncate text-xs text-slate-500">{u.email}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>
          </div>
        )}

        {tab === "stories" && (
          <div className="mt-6">
            <Card title={`${shown.length} ${shown.length === 1 ? "story" : "stories"}`} subtitle="Preview, approve, reject or delete">
              <div className="grid gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-4 sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto_auto_auto] lg:items-center">
                <div className="sm:col-span-2 lg:col-span-1">{searchBox(q, (v) => refilter(setQ, v), "Search by title or author", "Search stories")}</div>
                <select value={filter} onChange={(e) => refilter(setFilter, e.target.value)} aria-label="Filter by status" className={SELECT}>
                  <option value="all">All statuses</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
                <select value={section} onChange={(e) => refilter(setSection, e.target.value)} aria-label="Filter by section" className={SELECT}>
                  <option value="all">All sections</option>
                  {SECTIONS.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
                <select value={sort} onChange={(e) => refilter(setSort, e.target.value)} aria-label="Sort stories" className={SELECT}>
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                </select>
                {hasFilters ? (
                  <button
                    type="button"
                    onClick={() => {
                      setFilter("all");
                      setSection("all");
                      setSort("newest");
                      setQ("");
                      setStoryPage(1);
                    }}
                    className="cursor-pointer justify-self-start text-sm font-semibold text-accent hover:underline"
                  >
                    Clear
                  </button>
                ) : (
                  <span className="hidden lg:block" />
                )}
              </div>

              {/* Phones and small tablets: cards */}
              <ul className="divide-y divide-slate-100 md:hidden">
                {storyData.items.map((s) => (
                  <li key={s.id} className="p-4">
                    <div className="flex gap-3">
                      <Photo src={photoUrl(s.photo)} alt="" fallback="#e2e8f0" className="h-16 w-20 shrink-0 rounded-lg" />
                      <div className="min-w-0">
                        <p className="line-clamp-2 font-semibold text-ink">{s.title}</p>
                        <p className="mt-1 text-xs text-slate-500">
                          by {s.author} · {s.date}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        <Pill classes={SECTION_PILL[s.section]}>{s.section}</Pill>
                        <StatusPill status={s.status} />
                      </div>
                      {storyActions(s)}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Tablets and up: table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className={TH}>Story</th>
                      <th className={TH}>Section</th>
                      <th className={TH}>Date</th>
                      <th className={TH}>Status</th>
                      <th className={`${TH} text-right`}>Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {storyData.items.map((s) => (
                      <tr key={s.id} className="transition hover:bg-slate-50">
                        <td className="max-w-sm px-5 py-4">
                          <div className="flex items-center gap-3">
                            <Photo src={photoUrl(s.photo)} alt="" fallback="#e2e8f0" className="h-12 w-16 shrink-0 rounded-lg" />
                            <div className="min-w-0">
                              <p className="truncate font-semibold text-ink">{s.title}</p>
                              <p className="text-xs text-slate-500">by {s.author}</p>
                            </div>
                          </div>
                        </td>
                        <td className={TD}>
                          <Pill classes={SECTION_PILL[s.section]}>{s.section}</Pill>
                        </td>
                        <td className={`${TD} whitespace-nowrap`}>{s.date}</td>
                        <td className={TD}>
                          <StatusPill status={s.status} />
                        </td>
                        <td className={TD}>{storyActions(s)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {shown.length === 0 && <p className="px-5 py-12 text-center text-sm text-slate-500">No stories match these filters.</p>}
              <Pagination page={storyData.page} totalPages={storyData.totalPages} total={storyData.total} size={ADMIN_PAGE_SIZE} className="px-5 pb-5" alwaysShow={shown.length > 0} onChange={setStoryPage} />
            </Card>
          </div>
        )}

        {tab === "users" && (
          <div className="mt-6">
            <Card
              title={`${shownUsers.length} ${shownUsers.length === 1 ? "user" : "users"}`}
              subtitle="Edit contact details or remove accounts"
              action={<div className="w-full sm:w-72">{searchBox(uq, (v) => { setUq(v); setUserPage(1); }, "Search name, email or phone", "Search users")}</div>}
            >
              {userError && (
                <p role="alert" className="border-b border-red-100 bg-red-50 px-5 py-3 text-sm text-red-700">
                  {userError}
                </p>
              )}

              {/* Phones and small tablets: cards */}
              <ul className="divide-y divide-slate-100 md:hidden">
                {userData.items.map((u) => (
                  <li key={u.id} className="p-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={u.name} id={u.id} />
                      <div className="min-w-0 flex-1">
                        {editingId === u.id ? (
                          <input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} aria-label="User name" maxLength={60} className={`w-full ${INPUT}`} />
                        ) : (
                          <p className="truncate font-semibold text-ink">{u.name}</p>
                        )}
                      </div>
                      <Pill classes={u.role === "Admin" ? "bg-slate-900 text-white ring-slate-900" : "bg-slate-50 text-slate-700 ring-slate-200"}>{u.role}</Pill>
                    </div>
                    <div className="mt-3 space-y-2 text-sm text-slate-600">
                      {editingId === u.id ? (
                        <>
                          <input type="email" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} aria-label="User email" className={`w-full ${INPUT}`} />
                          <input type="tel" value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} aria-label="User phone" maxLength={20} className={`w-full ${INPUT}`} />
                        </>
                      ) : (
                        <>
                          <p className="truncate">{u.email}</p>
                          <p>{u.phone}</p>
                        </>
                      )}
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <p className="text-xs text-slate-500">Joined {u.joined}</p>
                      {userActions(u)}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Tablets and up: table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className={TH}>Name</th>
                      <th className={TH}>Email</th>
                      <th className={TH}>Phone</th>
                      <th className={TH}>Role</th>
                      <th className={TH}>Joined</th>
                      <th className={`${TH} text-right`}>Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {userData.items.map((u) => (
                      <tr key={u.id} className="transition hover:bg-slate-50">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <Avatar name={u.name} id={u.id} className="h-9 w-9 text-xs" />
                            {editingId === u.id ? (
                              <input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} aria-label="User name" maxLength={60} className={`w-36 ${INPUT}`} />
                            ) : (
                              <span className="font-semibold text-ink">{u.name}</span>
                            )}
                          </div>
                        </td>
                        <td className={TD}>
                          {editingId === u.id ? (
                            <input type="email" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} aria-label="User email" className={`w-52 ${INPUT}`} />
                          ) : (
                            u.email
                          )}
                        </td>
                        <td className={`${TD} whitespace-nowrap`}>
                          {editingId === u.id ? (
                            <input type="tel" value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} aria-label="User phone" maxLength={20} className={`w-40 ${INPUT}`} />
                          ) : (
                            u.phone
                          )}
                        </td>
                        <td className={TD}>
                          <Pill classes={u.role === "Admin" ? "bg-slate-900 text-white ring-slate-900" : "bg-slate-50 text-slate-700 ring-slate-200"}>{u.role}</Pill>
                        </td>
                        <td className={`${TD} whitespace-nowrap`}>{u.joined}</td>
                        <td className={TD}>{userActions(u)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {shownUsers.length === 0 && <p className="px-5 py-12 text-center text-sm text-slate-500">No users match your search.</p>}
              <Pagination page={userData.page} totalPages={userData.totalPages} total={userData.total} size={ADMIN_PAGE_SIZE} className="px-5 pb-5" alwaysShow={shownUsers.length > 0} onChange={setUserPage} />
            </Card>
          </div>
        )}
      </div>

      {preview && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/70 backdrop-blur-sm sm:items-center sm:p-4" onClick={() => setPreviewId(null)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Story preview"
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
          >
            <div className="relative shrink-0">
              <Photo src={photoUrl(preview.photo)} alt={preview.title} fallback="#e2e8f0" className="aspect-[16/9] max-h-56 w-full sm:max-h-64" />
              <button
                type="button"
                onClick={() => setPreviewId(null)}
                aria-label="Close preview"
                className="absolute right-3 top-3 grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white/90 text-ink shadow transition hover:bg-white"
              >
                <Icon name="close" size={18} />
              </button>
            </div>

            {/* Only this part scrolls, so long stories never push the buttons off screen */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <Pill classes={SECTION_PILL[preview.section]}>{preview.section}</Pill>
                <StatusPill status={preview.status} />
              </div>
              <h2 className="mt-3 text-2xl font-extrabold leading-tight text-ink">{preview.title}</h2>
              <p className="mt-2 text-sm text-slate-500">
                by {preview.author} · {preview.date}
              </p>
              <p className="mt-5 whitespace-pre-line leading-relaxed text-slate-700">{preview.body}</p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3 border-t border-slate-100 bg-white px-6 py-4 sm:px-8">
              {preview.status !== "approved" && (
                <button type="button" onClick={() => setStatus(preview.id, "approved")} className="cursor-pointer rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700">
                  Approve
                </button>
              )}
              {preview.status !== "rejected" && (
                <button type="button" onClick={() => setStatus(preview.id, "rejected")} className="cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold text-red-600 ring-1 ring-red-200 transition hover:bg-red-50">
                  Reject
                </button>
              )}
              <button type="button" onClick={() => setPreviewId(null)} className="ml-auto cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
