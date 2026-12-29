"use client";

import { useRef, useState, useTransition, type ReactNode } from "react";
import { reserveTable, type ReservationResult } from "@/app/actions/reservation";
import { buttonStyles } from "@/components/ui/button-styles";
import { site } from "@/config/site";
import type { Copy } from "@/content/en/copy";
import { formatDate } from "@/lib/format";
import { addDays, bookingSlots, cafeNow } from "@/lib/opening-hours";
import {
  dateProblem,
  firstBookableDate,
  validateReservation,
  type ReservationError,
  type ReservationErrors,
  type ReservationField,
} from "@/lib/reservation";

type Props = { copy: Copy["reservation"]; locale: string; privacyPath: string };

const fieldOrder: ReservationField[] = ["date", "time", "guests", "name", "email"];
const inputStyle =
  "block h-12 w-full rounded-control border-[1.5px] border-control bg-white px-3 text-base font-medium text-ink aria-invalid:border-error disabled:bg-linen disabled:text-muted";

function preferredTime(slots: string[], wanted: string) {
  return slots.includes(wanted) ? wanted : slots.includes("10:00") ? "10:00" : (slots[0] ?? "");
}

export function ReservationForm({ copy, locale, privacyPath }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(() => {
    const date = firstBookableDate();
    return { date, time: preferredTime(date ? bookingSlots(date) : [], ""), guests: "2", name: "", email: "", website: "" };
  });
  const [today] = useState(() => cafeNow().date);
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [result, setResult] = useState<ReservationResult | null>(null);
  const [pending, startTransition] = useTransition();
  const slots = !dateProblem(values.date) ? bookingSlots(values.date) : [];

  function errorText(error: ReservationError) {
    return copy.errors[error]
      .replace("{max}", String(site.booking.maxGuests))
      .replace("{days}", String(site.booking.maxDaysAhead));
  }

  function change(field: keyof typeof values, value: string) {
    setResult(null);
    if (field !== "date") {
      setValues({ ...values, [field]: value });
      setErrors({ ...errors, [field]: undefined });
      return;
    }
    // Say right away when a day is closed, and offer only that day's times.
    const problem = value ? dateProblem(value) : null;
    const nextSlots = value && !problem ? bookingSlots(value) : [];
    setValues({ ...values, date: value, time: preferredTime(nextSlots, values.time) });
    setErrors({ ...errors, date: problem ?? undefined, time: undefined });
  }

  function showErrors(next: ReservationErrors) {
    setErrors(next);
    const first = fieldOrder.find((field) => next[field]);
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  function submit() {
    if (pending) return;
    const check = validateReservation(values);
    if (!check.ok) return showErrors(check.errors);
    startTransition(async () => {
      const answer = await reserveTable(values).catch((): ReservationResult => ({ status: "failed" }));
      setResult(answer);
      if (answer.status === "invalid") showErrors(answer.errors);
    });
  }

  if (result?.status === "demo" || result?.status === "sent") {
    const { reservation, status } = result;
    const plural = new Intl.PluralRules(locale).select(reservation.guests) === "one" ? "one" : "other";
    return (
      <div className="mt-8" role="status">
        <h3 tabIndex={-1} ref={(heading) => heading?.focus()} className="text-xl font-semibold outline-none">
          {status === "demo" ? copy.demoTitle : copy.sentTitle}
        </h3>
        <p className="mt-2 font-medium text-muted">
          {status === "demo" ? copy.demoBody : copy.sentBody.replace("{email}", reservation.email)}
        </p>
        <div className="mt-6 rounded-card border border-edge bg-stone p-5 font-medium">
          <p className="text-lg font-semibold">
            {copy.summary.replace("{date}", formatDate(reservation.date, locale)).replace("{time}", reservation.time)}
          </p>
          <p className="mt-1">{copy.summaryGuests[plural].replace("{count}", String(reservation.guests))}</p>
          <p className="mt-1 [overflow-wrap:anywhere]">{reservation.name}, {reservation.email}</p>
        </div>
        <button type="button" onClick={() => setResult(null)} className={`${buttonStyles.secondary} mt-6 cursor-pointer`}>
          {copy.again}
        </button>
      </div>
    );
  }

  const fieldProps = (field: ReservationField) => ({
    id: `reservation-${field}`,
    name: field,
    required: true,
    value: values[field],
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": `reservation-${field}-error`,
    onChange: (event: { target: { value: string } }) => change(field, event.target.value),
    className: inputStyle,
  });
  const field = (name: ReservationField, control: ReactNode) => (
    <div>
      <label htmlFor={`reservation-${name}`} className="mb-1.5 block text-sm font-semibold">{copy[name]}</label>
      {control}
      <p id={`reservation-${name}-error`} aria-live="polite" className="mt-1.5 text-sm font-semibold text-error empty:hidden">
        {errors[name] ? errorText(errors[name]) : ""}
      </p>
    </div>
  );
  const phoneLink = <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="whitespace-nowrap underline underline-offset-2">{site.phone}</a>;
  const [groupBefore, groupAfter] = copy.largeGroup.replace("{max}", String(site.booking.maxGuests)).split("{phone}");
  const [failedBefore, failedAfter] = copy.failed.split("{phone}");

  return (
    <form
      ref={form}
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
      className="mt-6 grid gap-5"
    >
      {field("date", <input type="date" min={today} max={addDays(today, site.booking.maxDaysAhead)} {...fieldProps("date")} />)}
      <div className="grid grid-cols-2 items-start gap-4">
        {field(
          "time",
          <select {...fieldProps("time")} disabled={slots.length === 0}>
            {slots.length === 0 && <option value="">{copy.noTimes}</option>}
            {slots.map((slot) => <option key={slot}>{slot}</option>)}
          </select>,
        )}
        {field(
          "guests",
          <select {...fieldProps("guests")}>
            {Array.from({ length: site.booking.maxGuests }, (_, index) => <option key={index}>{index + 1}</option>)}
          </select>,
        )}
      </div>
      <p className="-mt-2 text-sm font-medium text-muted">{groupBefore}{phoneLink}{groupAfter}</p>
      {field("name", <input type="text" autoComplete="name" maxLength={100} {...fieldProps("name")} />)}
      {field("email", <input type="email" autoComplete="email" maxLength={200} {...fieldProps("email")} />)}
      <div aria-hidden="true" className="hidden">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(event) => change("website", event.target.value)} />
      </div>
      <button type="submit" aria-disabled={pending} className={`${buttonStyles.accent} mt-1 min-h-14 cursor-pointer aria-disabled:cursor-progress aria-disabled:bg-muted`}>
        {pending ? copy.submitting : copy.submit}
      </button>
      <p role="alert" className="text-sm font-semibold text-error empty:hidden">
        {result?.status === "failed" ? <>{failedBefore}{phoneLink}{failedAfter}</> : null}
      </p>
      <p className="text-sm font-medium text-muted">
        {copy.privacy} <a href={privacyPath} className="underline underline-offset-2">{copy.privacyLink}</a>
      </p>
    </form>
  );
}
