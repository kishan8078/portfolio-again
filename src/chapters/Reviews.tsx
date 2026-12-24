import { useEffect, useState } from "react";
import {
  addDoc,
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  type Timestamp,
} from "firebase/firestore";
import { db } from "../../firebase/firebase";
import { Chapter, Panel } from "./Chapter";

interface Review {
  id: string;
  name: string;
  text: string;
  createdAt: Timestamp | null; // null for a moment while the server timestamp is pending
}

const field =
  "w-full rounded-lg border border-white/20 bg-slate-900 px-3 py-2 text-white placeholder:text-slate-400 focus:border-pink-300 focus:outline-none";

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [trap, setTrap] = useState(""); // honeypot: real visitors never fill this
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "wait" | "error"
  >("idle");

  useEffect(() => {
    const q = query(
      collection(db, "reviews"),
      orderBy("createdAt", "desc"),
      limit(30),
    );
    const unsub = onSnapshot(
      q,
      (snap) =>
        setReviews(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<Review, "id">),
          })),
        ),
      () => {}, // ignore read errors so the page never breaks
    );
    return unsub;
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const n = name.trim();
    const t = text.trim();
    if (trap || !n || !t) return;

    let last = 0;
    try {
      last = Number(localStorage.getItem("review-last") ?? 0);
    } catch {
      /* ignore */
    }
    if (Date.now() - last < 60_000) {
      setStatus("wait");
      return;
    }

    setStatus("sending");
    try {
      await addDoc(collection(db, "reviews"), {
        name: n.slice(0, 40),
        text: t.slice(0, 500),
        createdAt: serverTimestamp(),
      });
      try {
        localStorage.setItem("review-last", String(Date.now()));
      } catch {
        /* ignore */
      }
      setName("");
      setText("");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <Chapter id="reviews" scene={5} align="right">
      <Panel tag="07 · REVIEWS" title="Leave a review" accent="pink">
        <form onSubmit={submit} className="space-y-3">
          <input
            className={field}
            placeholder="Your name"
            maxLength={40}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <textarea
            className={field}
            placeholder="What did you think of the site?"
            rows={3}
            maxLength={500}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <input
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
          />

          <div className="flex items-center justify-between gap-3">
            <button
              disabled={status === "sending" || !name.trim() || !text.trim()}
              className="rounded-full border border-pink-300/60 px-5 py-2 font-medium text-pink-200 transition hover:bg-pink-300 hover:text-slate-950 disabled:opacity-40"
            >
              {status === "sending" ? "Posting…" : "Post review"}
            </button>
            <span className="text-xs text-slate-400">{text.length}/500</span>
          </div>

          {status === "sent" && (
            <p className="text-lime-300">Thanks for your review!</p>
          )}
          {status === "wait" && (
            <p className="text-amber-300">
              Please wait a minute before posting again.
            </p>
          )}
          {status === "error" && (
            <p className="text-red-300">Couldn't post. Please try again.</p>
          )}
        </form>

        <ul className="mt-6 max-h-52 space-y-3 overflow-y-auto pr-1">
          {reviews.map((r) => (
            <li key={r.id} className="border-l-2 border-pink-300/60 pl-3">
              <p className="text-sm font-bold text-white">
                {r.name}
                {r.createdAt && (
                  <span className="ml-2 font-normal text-slate-400">
                    {r.createdAt.toDate().toLocaleDateString()}
                  </span>
                )}
              </p>
              <p className="break-words text-slate-300">{r.text}</p>
            </li>
          ))}
          {reviews.length === 0 && (
            <li className="text-slate-400">No reviews yet. Be the first.</li>
          )}
        </ul>
      </Panel>
    </Chapter>
  );
}
