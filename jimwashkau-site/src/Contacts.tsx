import { useEffect, useMemo, useRef, useState } from 'react';
import { Home, Phone, Search } from 'lucide-react';
import book from './data/contacts.json';

type Phone = {
  number: string;
  normalized: string | null;
  type: string;
  primary?: boolean;
};

type RawContact = {
  id: number;
  name: string;
  phones: Phone[];
};

type Contact = {
  id: number;
  name: string;
  phones: Phone[];
  letter: string;
};

const TYPE_LABELS: Record<string, string> = {
  mobile: 'Mobile',
  home: 'Home',
  work: 'Work',
  main: 'Main',
  other: 'Other',
  fax_home: 'Fax',
};

const LETTERS = ['#', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

function digits(value: string) {
  return value.replace(/\D/g, '');
}

function phoneScore(phone: Phone) {
  return (phone.primary ? 2 : 0) + (/[()\-\s]/.test(phone.number) ? 1 : 0);
}

function dedupePhones(phones: Phone[]) {
  const seen = new Set<string>();
  const unique: Phone[] = [];
  for (const phone of [...phones].sort((a, b) => phoneScore(b) - phoneScore(a))) {
    const key = phone.normalized || digits(phone.number) || phone.number;
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(phone);
  }
  return unique;
}

function letterFor(name: string) {
  const first = name.trim().charAt(0).toUpperCase();
  return /[A-Z]/.test(first) ? first : '#';
}

function telHref(phone: Phone) {
  if (phone.normalized) return `tel:${phone.normalized}`;
  const trimmed = phone.number.trim();
  if (trimmed.startsWith('+')) return `tel:${trimmed.replace(/[^\d+]/g, '')}`;
  const numeric = digits(trimmed);
  return `tel:${numeric || trimmed}`;
}

function typeLabel(type: string) {
  return TYPE_LABELS[type] || type;
}

function nameKey(name: string) {
  return name.trim().toLowerCase().replace(/\s+/g, ' ');
}

const contacts: Contact[] = [...(book.contacts as RawContact[]).reduce((groups, contact) => {
  const name = contact.name.trim();
  const key = nameKey(name);
  const existing = groups.get(key);
  if (!existing) {
    groups.set(key, {
      id: contact.id,
      name,
      phones: dedupePhones(contact.phones ?? []),
      letter: letterFor(name),
    });
    return groups;
  }
  existing.phones = dedupePhones([...existing.phones, ...(contact.phones ?? [])]);
  if (name.length > existing.name.length) existing.name = name;
  return groups;
}, new Map<string, Contact>()).values()].sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base', numeric: true }));

const withNumbers = contacts.filter((contact) => contact.phones.length > 0).length;

export default function Contacts() {
  const [query, setQuery] = useState('');
  const pendingLetter = useRef<string | null>(null);
  const normalizedQuery = query.trim().toLowerCase();
  const queryDigits = digits(query);

  const visible = useMemo(() => {
    if (!normalizedQuery) return contacts;
    return contacts.filter((contact) => {
      if (contact.name.toLowerCase().includes(normalizedQuery)) return true;
      return queryDigits.length >= 3 && contact.phones.some((phone) => digits(phone.normalized || phone.number).includes(queryDigits));
    });
  }, [normalizedQuery, queryDigits]);

  const grouped = useMemo(() => {
    const groups = new Map<string, Contact[]>();
    for (const contact of visible) {
      const list = groups.get(contact.letter) ?? [];
      list.push(contact);
      groups.set(contact.letter, list);
    }
    return LETTERS.filter((letter) => groups.has(letter)).map((letter) => ({ letter, contacts: groups.get(letter) ?? [] }));
  }, [visible]);

  const present = new Set(contacts.map((contact) => contact.letter));

  useEffect(() => {
    const letter = pendingLetter.current;
    if (!letter || query) return;
    pendingLetter.current = null;
    document.getElementById(`letter-${letter}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [query, grouped]);

  function jump(letter: string) {
    if (query) {
      pendingLetter.current = letter;
      setQuery('');
      return;
    }
    document.getElementById(`letter-${letter}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-brand selection:text-white">
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-black">
        <div className="mx-auto flex h-20 max-w-3xl items-center justify-between px-4">
          <a href="/" className="group flex items-center text-xl font-bold uppercase tracking-tighter">
            <Home className="mr-2 text-zinc-500 transition-colors group-hover:text-brand" size={20} />
            JimWashkau<span className="text-brand">.com</span>
          </a>
          <div className="text-xs font-bold uppercase tracking-[0.22em] text-brand">Contacts</div>
        </div>
      </nav>

      <div className="mx-auto max-w-3xl px-4 pb-24 pt-20">
        <header className="py-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand">Personal · Unlisted URL</p>
          <h1 className="mt-4 text-5xl font-black uppercase leading-[0.9] md:text-6xl">
            Address <span className="text-brand">Book</span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400">
            {contacts.length} people, {withNumbers} with a number. Search a name or type a few digits, then tap to call.
          </p>
        </header>

        <div className="sticky top-20 z-40 -mx-4 border-b border-white/10 bg-black px-4 py-3">
          <label className="flex items-center gap-3 border border-white/15 bg-zinc-950 px-4 py-3 focus-within:border-brand">
            <Search className="shrink-0 text-zinc-500" size={18} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Name or number"
              autoComplete="off"
              autoCapitalize="off"
              enterKeyHint="search"
              className="w-full bg-transparent text-lg text-white outline-none placeholder:text-zinc-600"
            />
          </label>
        </div>
        <div className="mt-4 flex flex-wrap gap-1" aria-label="Jump to a letter">
          {LETTERS.map((letter) => (
            <button
              key={letter}
              type="button"
              disabled={!present.has(letter)}
              onClick={() => jump(letter)}
              className="h-9 w-8 shrink-0 text-xs font-bold text-zinc-400 enabled:hover:text-brand disabled:text-zinc-800"
            >
              {letter}
            </button>
          ))}
        </div>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
          {visible.length} {visible.length === 1 ? 'match' : 'matches'}
        </p>

        {grouped.length === 0 ? (
          <p className="py-16 text-center text-zinc-500">No one matches that search.</p>
        ) : (
          <div className="mt-6 space-y-8">
            {grouped.map((group) => (
              <section key={group.letter} id={`letter-${group.letter}`} className="scroll-mt-44">
                <h2 className="border-b border-white/10 pb-2 text-sm font-black tracking-[0.2em] text-brand">{group.letter}</h2>
                <ul className="divide-y divide-white/10">
                  {group.contacts.map((contact) => (
                    <li key={contact.id} className="py-4">
                      <p className="text-lg font-bold normal-case leading-tight tracking-normal text-white">{contact.name}</p>
                      {contact.phones.length === 0 ? (
                        <p className="mt-2 text-sm text-zinc-600">No number saved</p>
                      ) : (
                        <div className="mt-3 grid gap-2">
                          {contact.phones.map((phone) => (
                            <a
                              key={`${contact.id}-${phone.normalized || phone.number}-${phone.type}`}
                              href={telHref(phone)}
                              className="flex min-h-12 items-center justify-between gap-4 border border-white/10 bg-zinc-950 px-4 py-3 transition-colors hover:border-brand"
                            >
                              <span>
                                <span className="block font-mono text-base text-white">{phone.number}</span>
                                <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-500">
                                  {typeLabel(phone.type)}
                                  {phone.primary ? ' · Primary' : ''}
                                </span>
                              </span>
                              <Phone className="shrink-0 text-brand" size={18} />
                            </a>
                          ))}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
