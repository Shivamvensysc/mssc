import { useEffect, useState } from "react";

/**
 * Registration is open until REGISTRATION_CLOSE_AT (IST). After that it closes
 * automatically and /register shows the "Registration Closed" page.
 * Set to `null` to keep registration open.
 */
// export const REGISTRATION_CLOSE_AT: Date | null = new Date(
//   "2026-12-31T23:59:59+05:30",
// );
export const REGISTRATION_CLOSE_AT: Date | null = new Date(
  "2026-12-31T17:00:00+05:30",
);

// export const REGISTRATION_CLOSE_AT: Date | null = new Date(
//   "2026-12-08T12:30:00+05:30",
// );

/**
 * Registration opens at REGISTRATION_OPEN_AT (IST) — "Online Link Active From".
 * Before this time the Registration / Start Online Application buttons are disabled
 * and /register redirects to the home page. Set to `null` to open it immediately.
 */
export const REGISTRATION_OPEN_AT: Date | null = new Date(
  "2026-12-11T05:00:00+05:30",
);

export const isRegistrationNotOpenYet = (now: number = Date.now()): boolean =>
  REGISTRATION_OPEN_AT !== null && now < REGISTRATION_OPEN_AT.getTime();

export const isRegistrationClosed = (now: number = Date.now()): boolean =>
  REGISTRATION_CLOSE_AT !== null && now > REGISTRATION_CLOSE_AT.getTime();

export const getRegistrationCloseLabel = (): { date: string; time: string } | null => {
  if (!REGISTRATION_CLOSE_AT) return null;
  return {
    date: REGISTRATION_CLOSE_AT.toLocaleDateString("en-US", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "long",
      day: "2-digit",
    }),
    time: REGISTRATION_CLOSE_AT.toLocaleTimeString("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
};

export const useRegistrationClosed = () => {
  const [closed, setClosed] = useState(isRegistrationClosed());

  useEffect(() => {
    const check = () => setClosed(isRegistrationClosed());

    const timeout =
      REGISTRATION_CLOSE_AT !== null && Date.now() <= REGISTRATION_CLOSE_AT.getTime()
        ? window.setTimeout(
            check,
            Math.min(REGISTRATION_CLOSE_AT.getTime() - Date.now() + 1000, 2_147_000_000),
          )
        : undefined;

    const interval = window.setInterval(check, 5000);

    const onVisible = () => {
      if (document.visibilityState === "visible") check();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", check);

    check();

    return () => {
      if (timeout) window.clearTimeout(timeout);
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", check);
    };
  }, []);

  return closed;
};

// true until REGISTRATION_OPEN_AT; flips to false automatically once the open time is reached
export const useRegistrationNotOpenYet = () => {
  const [notOpenYet, setNotOpenYet] = useState(isRegistrationNotOpenYet());

  useEffect(() => {
    const check = () => setNotOpenYet(isRegistrationNotOpenYet());

    const timeout =
      REGISTRATION_OPEN_AT !== null && Date.now() < REGISTRATION_OPEN_AT.getTime()
        ? window.setTimeout(
            check,
            Math.min(REGISTRATION_OPEN_AT.getTime() - Date.now() + 1000, 2_147_000_000),
          )
        : undefined;

    const interval = window.setInterval(check, 5000);

    const onVisible = () => {
      if (document.visibilityState === "visible") check();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", check);

    check();

    return () => {
      if (timeout) window.clearTimeout(timeout);
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", check);
    };
  }, []);

  return notOpenYet;
};