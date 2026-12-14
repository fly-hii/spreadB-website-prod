// Single download link for the QR code: https://www.spreadb.com/app
// Android -> Google Play, iPhone/iPad -> App Store, anything else -> home page.

const APP_STORE_URL = "https://apps.apple.com/in/app/spreadb/id6763773938";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.spreadb.mobile&hl=en_IN";

export const dynamic = "force-dynamic";

export function GET(request) {
  const ua = request.headers.get("user-agent") || "";

  let target = new URL("/", request.url).toString();
  if (/android/i.test(ua)) target = PLAY_STORE_URL;
  else if (/iphone|ipad|ipod/i.test(ua)) target = APP_STORE_URL;

  return new Response(null, {
    status: 302,
    headers: { Location: target, "Cache-Control": "no-store", Vary: "User-Agent" },
  });
}
