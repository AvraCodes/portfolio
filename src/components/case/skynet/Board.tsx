"use client";

import { useEffect, useState } from "react";
import { actions, may, roles, start, type Flight, type Role } from "@/content/skynet-case";
import { useMotion } from "@/lib/motion";

type Move = { role: Role; action: string; refused?: string };
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ", COLUMNS = 9;

/** Two rows of nine letters: every status fits, one word to a row. */
const lay = (status: string) => status.toUpperCase().split(" ").map((word) => word.padEnd(COLUMNS)).join("").padEnd(COLUMNS * 2);

function Flaps({ status }: { status: string }) {
  const motion = useMotion(), target = lay(status);
  const [{ now, was }, setShown] = useState({ now: target, was: target, turn: 0 });
  useEffect(() => {
    if (now === target) return;
    const timer = setTimeout(() => setShown((shown) => {
      const next = shown.turn + 1;
      // Letters settle from left to right, after a few wrong ones.
      const letters = [...target].map((letter, i) => (!motion || shown.now[i] === letter || next > 2 + (i % COLUMNS) * 0.6 ? letter : LETTERS[(i * 7 + next * 5) % 26]));
      const settled = letters.join("");
      return { now: settled, was: shown.now, turn: settled === target ? 0 : next };
    }), motion ? 85 : 0);
    return () => clearTimeout(timer);
  }, [motion, now, target]);
  return (
    <div className="skynet-flaps" aria-hidden="true">
      {[...now].map((letter, i) => <i key={`${i}${was[i]}${letter}`} data-now={letter} data-turned={was[i] !== letter || undefined} />)}
    </div>
  );
}

/** Move one flight from Scheduled to Closed. The project's own rules answer. */
export function Board() {
  const [role, setRole] = useState<Role>("Dispatcher");
  const [flight, setFlight] = useState<Flight>(start);
  const [moves, setMoves] = useState<Move[]>([]);
  const last = moves[0], closed = flight.status === "Closed";

  const act = ({ name, by, refuse, then }: (typeof actions)[number]) => {
    const refused = (!may(role, by) && `${role} can’t do this. It takes: ${by.join(" or ")}.`) || refuse(flight) || undefined;
    if (!refused) setFlight({ ...flight, ...then });
    setMoves([{ role, action: name, refused }, ...moves]);
  };
  const again = () => { setFlight(start); setMoves([]); setRole("Dispatcher"); };

  const accepted = moves.filter((move) => !move.refused).length;
  const says = !last ? "Get this flight to Closed. The aircraft has an open defect."
    : last.refused ?? (closed ? `Closed in ${accepted} steps, with ${moves.length - accepted} refused.` : `${last.action}: done.`);

  return (
    <div className="skynet">
      {/* Two names for one rattle: switching between them plays it again. */}
      <div className="skynet-board" data-refused={last?.refused && (moves.length % 2 ? "odd" : "even")}>
        <dl className="label">
          <div><dt>Flight</dt><dd>SIM-X, simulated</dd></div>
          <div><dt>Aircraft</dt><dd>ZZ-X7</dd></div>
          <div data-bad={flight.aircraft === "Grounded" || undefined}><dt>Aircraft status</dt><dd>{flight.aircraft}</dd></div>
          <div data-bad={flight.defect || undefined}><dt>Open defects</dt><dd>{flight.defect ? 1 : 0}</dd></div>
        </dl>
        <p className="visually-hidden">Flight status: {flight.status}</p>
        <Flaps status={flight.status} />
        {last?.refused && <b key={moves.length} className="skynet-stamp" aria-hidden="true">Refused</b>}
      </div>
      <p className="skynet-says" aria-live="polite"><span key={moves.length}>{says}</span></p>
      <div className="skynet-desk">
        <div role="group" aria-label="Your role" className="skynet-roles label">
          {roles.map((name) => <button key={name} type="button" aria-pressed={name === role} onClick={() => setRole(name)}>{name}</button>)}
        </div>
        <div role="group" aria-label="Actions" className="skynet-actions label">
          {actions.map((action) => <button key={action.name} type="button" onClick={() => act(action)}>{action.name}</button>)}
        </div>
        <div className="skynet-log">
          <p className="label">Your moves<button type="button" aria-disabled={!last} onClick={() => last && again()}>Start again</button></p>
          <ol>
            {moves.slice(0, 4).map((move, i) => (
              <li key={moves.length - i} data-refused={move.refused ? "" : undefined}><span>{move.role}</span>{move.action}<b>{move.refused ? "Refused" : "Done"}</b></li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
