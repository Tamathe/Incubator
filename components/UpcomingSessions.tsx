import {
  KIND_LABEL,
  meetingsForDate,
} from "@/lib/calendar";
import Link from "next/link";
import {
  bookingDateFromIso,
  loadFridaySlots,
  type FridaySlot,
} from "@/lib/friday-booking";
import AddToCalendarButton from "@/components/AddToCalendarButton";
import SubscribeAllButton from "@/components/SubscribeAllButton";

const HORIZON = 27;

function fmtDate(iso: string) {
  const date = bookingDateFromIso(iso);
  return date.toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
  });
}

function EmptySlot({ slot }: { slot: FridaySlot }) {
  const labels = {
    available: { chip: "Open to proposals", title: null, className: "kind-open" },
    reserved: {
      chip: "Reserved",
      title: "Incubator-led session",
      className: "kind-reserved",
    },
    held: { chip: "Held", title: "Proposal under review", className: "kind-held" },
    booked: { chip: "Scheduled", title: "Details coming soon", className: "kind-booked" },
    unavailable: {
      chip: "No meeting",
      title: null,
      className: "kind-unavailable",
    },
  } as const;
  const label = labels[slot.state];

  return (
    <div className="upcoming-row">
      <div className="row-head">
        <span className={`chip kind ${label.className}`}>{label.chip}</span>
        {label.title && <span className="row-title">{label.title}</span>}
      </div>
    </div>
  );
}

export default async function UpcomingSessions() {
  const slots = (await loadFridaySlots(new Date(), HORIZON)).filter(
    (slot) => slot.date >= "2027-01-15" && slot.date <= "2027-04-23",
  );
  const openCount = slots.filter((slot) => slot.state === "available").length;

  return (
    <section className="section container" id="schedule">
      <div className="section-head" style={{ flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
        <h2 className="h1" style={{ maxWidth: "20ch" }}>
          Spring 2027.
        </h2>
        <p>Fridays, noon–12:50 p.m. Eastern · Microsoft Teams</p>
        <p>
          {openCount} open Fridays. <Link href="/speak">Choose a Friday to speak.</Link>
        </p>
        <p>Named sessions are booked. Speaker topics are working summaries.</p>
      </div>

      <div className="upcoming">
        {slots.map((slot) => {
          const iso = slot.date;
          const meetings = meetingsForDate(iso);
          const isCancelledDay =
            meetings.length > 0 && meetings.every((m) => m.kind === "cancelled");
          const dateLabel = fmtDate(iso);

          return (
            <div
              key={iso}
              className={`upcoming-day${isCancelledDay ? " is-cancelled" : ""}`}
            >
              <div className="upcoming-date">
                <span>{dateLabel}</span>
              </div>

              <div className="upcoming-rows">
                {meetings.length === 0 ? (
                  <EmptySlot slot={slot} />
                ) : (
                  meetings.map((m, i) => (
                    <div className="upcoming-row" key={`${iso}-${i}`}>
                      <div className="row-head">
                        <span className={`chip kind kind-${m.kind}`}>
                          {KIND_LABEL[m.kind]}
                        </span>
                        {m.pageUrl ? (
                          <Link className="row-title row-title-link" href={m.pageUrl}>
                            {m.title}
                          </Link>
                        ) : (
                          <span className="row-title">{m.title}</span>
                        )}
                      </div>
                      {m.blurb && <div className="row-blurb">{m.blurb}</div>}
                      <div className="row-meta">
                        <span className="row-presenters">
                          {m.presenterUrl ? (
                            <a href={m.presenterUrl}>{m.presenters}</a>
                          ) : (
                            m.presenters ?? ""
                          )}
                        </span>
                        {m.kind !== "cancelled" && (
                          <div className="row-actions">
                            {m.pageUrl && (
                              <Link className="btn ghost sm" href={m.pageUrl}>
                                Session details <span className="arrow">-&gt;</span>
                              </Link>
                            )}
                            <AddToCalendarButton meeting={m} indexOnDate={i} />
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="upcoming-actions">
        <SubscribeAllButton slots={slots} />
      </div>
    </section>
  );
}

