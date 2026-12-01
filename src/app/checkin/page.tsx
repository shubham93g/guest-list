import { redirect } from 'next/navigation';
import { getSession } from '@/lib/session';
import { checkInGuest } from '@/lib/sheets';
import { CHECKIN_MODE, loginHref } from '@/lib/constants';
import { ui } from '@/lib/ui';
import type { SeatingCheckIn } from '@/types';

// Reached by scanning the QR code at the venue. Rendering this page checks the
// guest in (writes `yes` to Seating!checked_in) — it's never linked from other
// pages, so nothing prefetches it.
export const dynamic = 'force-dynamic';

function tableLabel(table: string): string {
  return /^\d+$/.test(table) ? `Table ${table}` : table;
}

export default async function CheckInPage() {
  const session = await getSession();
  if (!session) {
    redirect(loginHref(CHECKIN_MODE));
  }

  let seat: SeatingCheckIn | null = null;
  let failed = false;
  try {
    seat = await checkInGuest(session.phone);
  } catch (err) {
    console.error('[checkin] failed to check in guest', err);
    failed = true;
  }

  return (
    <main className="min-h-screen relative flex flex-col items-center justify-center py-12">
      <div className="fixed top-0 left-0 w-full -z-10 bg-cover bg-center" style={{ backgroundImage: "url('/hero.jpg')", height: '100lvh' }} />
      <div className={`fixed top-0 left-0 w-full -z-10 ${ui.overlay}`} style={{ height: '100lvh' }} />

      <div className={ui.formWrapper}>
        <div className="text-center mb-8">
          <p className="text-xs uppercase tracking-[0.3em] text-white/60 mb-4">Welcome</p>
          {seat?.name && <h1 className="text-4xl font-serif text-white">{seat.name}</h1>}
        </div>

        {seat ? (
          <div className={`${ui.formCard} text-center`}>
            <p className="text-xs uppercase tracking-[0.25em] text-white/60 mb-2">You&apos;re seated at</p>
            <p className="text-5xl font-serif text-white mb-6">{tableLabel(seat.table)}</p>
            <p className="text-white/80 text-sm mb-6">
              <span className="text-white font-medium">{seat.guestCount} {seat.guestCount === 1 ? 'guest' : 'guests'}</span>
            </p>
            <ul className={`${ui.infoBox} px-4 py-3 text-sm text-white/80 text-left space-y-3`}>
              <li className="flex gap-3">
                <span aria-hidden>🚪</span>
                <span>Ballroom doors open at <span className="text-white font-medium">11:30am</span>. Until then, please head to the cocktail reception area for some food and drinks.</span>
              </li>
              <li className="flex gap-3">
                <span aria-hidden>🪑</span>
                <span>Please be seated by <span className="text-white font-medium">12pm</span>.</span>
              </li>
              <li className="flex gap-3">
                <span aria-hidden>🗺️</span>
                <span>A seating plan in the cocktail reception area will help you find your table.</span>
              </li>
              <li className="flex gap-3">
                <span aria-hidden>🍽️</span>
                <span>Lunch is a buffet, and we also have standing tables if you would like to mingle with other guests.</span>
              </li>
              <li className="flex gap-3">
                <span aria-hidden>🚗</span>
                <span>Need a parking coupon, or have any questions? Please proceed to the registration table.</span>
              </li>
            </ul>
            <p className="text-xs text-white/50 mt-6">
              {seat.alreadyCheckedIn ? 'You were already checked in.' : 'You’re checked in — enjoy the afternoon!'}
            </p>
          </div>
        ) : (
          <div className={`${ui.formCard} text-center`}>
            <p className="text-white/80 text-sm">
              {failed
                ? 'We couldn’t check you in just now.'
                : 'We couldn’t find a table for your invite.'}
            </p>
            <p className="text-white text-sm mt-3">Please visit the registration table and we’ll help you right away.</p>
          </div>
        )}
      </div>
    </main>
  );
}
