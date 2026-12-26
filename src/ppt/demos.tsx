import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

// Pieces shared by both decks (see Deck.tsx). Businesses, people and numbers are made-up examples.

export const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export const Sample = ({ children = "Interactive demo with sample data" }: { children?: ReactNode }) => <p className="dk-sample">{children}</p>;

/** One choice out of a few. */
export function Pick<T extends string | number>({ label, options, value, onChange }: { label: string; options: readonly { id: T; label: ReactNode }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="dk-pick" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" className="dk-chip" aria-pressed={o.id === value} onClick={() => onChange(o.id)}>{o.label}</button>
      ))}
    </div>
  );
}

export type Msg = { me?: boolean; t: string };
export function Chat({ title, sub, msgs, typing, children }: { title: string; sub: string; msgs: Msg[]; typing?: boolean; children?: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" });
  }, [msgs.length, typing]);
  return (
    <div className="dk-card dk-chat">
      <div className="dk-chat-head"><b>{title}</b><span>{sub}</span></div>
      <div className="dk-msgs" ref={box} aria-live="polite">
        {msgs.map((m, i) => <p key={i} className="dk-msg" data-me={m.me || undefined}>{m.t}</p>)}
        {typing ? <p className="dk-msg dk-typing" data-me><span className="dk-sr">Typing</span><i /><i /><i /></p> : null}
      </div>
      {children}
    </div>
  );
}

/** What a business tells its AI agent, and what customers ask. `k` matches a typed question. */
export type Agent = {
  details: { id: string; label: string; value: string }[];
  asks: { q: string; k: RegExp; a: (d: Record<string, string>) => string }[];
};

export function AgentDemo({ agent, business, sub, active }: { agent: Agent; business: string; sub: string; active: boolean }) {
  const [details, setDetails] = useState(() => Object.fromEntries(agent.details.map((d) => [d.id, d.value])));
  const [msgs, setMsgs] = useState<Msg[]>([{ me: true, t: `Hi, welcome to ${business}. How can I help?` }]);
  const [pending, setPending] = useState<string | null>(null);
  const [text, setText] = useState("");

  useEffect(() => {
    if (pending === null) return;
    const t = setTimeout(() => {
      setMsgs((m) => [...m, { me: true, t: pending }]);
      setPending(null);
    }, 800);
    return () => clearTimeout(t);
  }, [pending]);

  const ask = (q: string) => {
    if (pending !== null || !q.trim()) return;
    const hit = agent.asks.find((x) => x.q === q) ?? agent.asks.find((x) => x.k.test(q));
    setMsgs((m) => [...m, { t: q.trim() }]);
    setPending(hit ? hit.a(details) : "I don't have that in the business details yet. I'll pass your question to the team.");
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(text);
    setText("");
  };

  return (
    <div className="dk-2 dk-even">
      <div className="dk-card dk-pad">
        <h3>Your business details</h3>
        <p className="dk-muted">Change any line, then ask again. The reply changes with it.</p>
        <div className="dk-fields">
          {agent.details.map((d) => (
            <label key={d.id}>
              {d.label}
              <input value={details[d.id]} maxLength={70} autoComplete="off" onChange={(e) => setDetails((s) => ({ ...s, [d.id]: e.target.value }))} />
            </label>
          ))}
        </div>
      </div>
      <Chat title={business} sub={sub} msgs={msgs} typing={active && pending !== null}>
        <div className="dk-asks">
          {agent.asks.map((x) => <button key={x.q} type="button" className="dk-chip" disabled={pending !== null} onClick={() => ask(x.q)}>{x.q}</button>)}
        </div>
        <form className="dk-send" onSubmit={submit}>
          <input value={text} onChange={(e) => setText(e.target.value)} maxLength={120} autoComplete="off" aria-label="Ask as a customer" placeholder="Ask as a customer" />
          <button type="submit" className="dk-btn" disabled={pending !== null}>Send</button>
        </form>
      </Chat>
    </div>
  );
}

/** Cover controls: the name and trade typed here run through the whole deck. */
export function CoverForm({ name, setName, placeholder, trades, trade, setTrade, onStart }: {
  name: string; setName: (v: string) => void; placeholder: string; trades: readonly { id: string; label: string }[]; trade: string; setTrade: (v: string) => void; onStart: () => void;
}) {
  return (
    <form className="dk-cover" onSubmit={(e) => { e.preventDefault(); onStart(); }}>
      <label>
        Your business name
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={28} autoComplete="off" placeholder={placeholder} />
      </label>
      <Pick label="Type of business" options={trades} value={trade} onChange={setTrade} />
      <button type="submit" className="dk-btn dk-big">Start the tour</button>
    </form>
  );
}

export type Tile = { t: string; s: string; to?: string };
/** Every feature on one slide: pick one to read about it, and jump to its demo if it has one. */
export function Everything({ tiles, go }: { tiles: Tile[]; go: (id: string) => void }) {
  const [k, setK] = useState(0);
  const to = tiles[k].to;
  return (
    <>
      <div className="dk-tiles">
        {tiles.map((x, i) => <button key={x.t} type="button" className="dk-tile" aria-pressed={i === k} onClick={() => setK(i)}>{x.t}</button>)}
      </div>
      <div className="dk-card dk-pad dk-detail" aria-live="polite">
        <div><h3>{tiles[k].t}</h3><p>{tiles[k].s}</p></div>
        {to ? <button type="button" className="dk-btn" onClick={() => go(to)}>Open the demo</button> : null}
      </div>
    </>
  );
}
