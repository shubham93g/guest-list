import { headers } from 'next/headers';
import QRCode from 'qrcode';
import { brideCoupleName } from '@/config/wedding';
import { ui } from '@/lib/ui';

// Public page for display at the venue (screen, tablet or print) — shows a QR
// code that opens /checkin on the guest's own phone. Not protected: the
// middleware matcher only covers the exact /checkin path. The URL is built
// from the request host so the same page works locally and in production.
export const dynamic = 'force-dynamic';

export default async function CheckInQRPage() {
  const h = await headers();
  const host = h.get('x-forwarded-host') ?? h.get('host') ?? 'localhost:3000';
  const proto = h.get('x-forwarded-proto') ?? (host.startsWith('localhost') ? 'http' : 'https');
  const checkinUrl = `${proto}://${host}/checkin`;

  const svg = await QRCode.toString(checkinUrl, { type: 'svg', margin: 1, errorCorrectionLevel: 'M' });

  return (
    <main className="min-h-screen relative flex flex-col items-center justify-center py-12">
      <div className="fixed top-0 left-0 w-full -z-10 bg-cover bg-center" style={{ backgroundImage: "url('/hero.jpg')", height: '100lvh' }} />
      <div className={`fixed top-0 left-0 w-full -z-10 ${ui.overlay}`} style={{ height: '100lvh' }} />

      <div className="w-full max-w-md mx-auto px-6 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-white/60 mb-4">{brideCoupleName}</p>
        <h1 className="text-4xl font-serif text-white mb-8">Welcome to our wedding reception</h1>

        <div className={`${ui.formCard}`}>
          <p className="text-white text-lg font-serif mb-1">Scan to check in</p>
          <p className="text-white/70 text-sm mb-6">and find your table</p>
          <div
            className="bg-white rounded-xl p-4 mx-auto w-full max-w-xs [&>svg]:w-full [&>svg]:h-auto"
            role="img"
            aria-label={`QR code linking to ${checkinUrl}`}
            dangerouslySetInnerHTML={{ __html: svg }}
          />
          <p className="text-white/50 text-xs mt-4 break-all">{checkinUrl}</p>
        </div>
      </div>
    </main>
  );
}
