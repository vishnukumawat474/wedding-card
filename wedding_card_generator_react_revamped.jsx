import React, { useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Download, Copy, Share2, Wand2 } from "lucide-react";
import html2canvas from "html2canvas";

// Expanded Indian Wedding Themes
const THEMES = {
  "Ganesh Ji": {
    bg: "from-yellow-50 via-amber-100 to-orange-50",
    border: "border-orange-700",
    accents: "text-orange-800",
    motif: "🙏",
    fontHeadline: "font-hindi",
  },
  "Varmala": {
    bg: "from-rose-50 via-pink-100 to-red-50",
    border: "border-rose-700",
    accents: "text-rose-800",
    motif: "💐",
    fontHeadline: "font-hindi",
  },
  "Kalash": {
    bg: "from-lime-50 via-green-100 to-emerald-50",
    border: "border-green-700",
    accents: "text-green-800",
    motif: "🥥",
    fontHeadline: "font-hindi",
  },
  "Shehnai": {
    bg: "from-indigo-50 via-purple-100 to-violet-50",
    border: "border-purple-700",
    accents: "text-purple-800",
    motif: "🎶",
    fontHeadline: "font-hindi",
  },
  "Invitation": {
    bg: "from-sky-50 via-blue-100 to-indigo-50",
    border: "border-blue-700",
    accents: "text-blue-800",
    motif: "📜",
    fontHeadline: "font-hindi",
  },
  "Indian Wedding": {
    bg: "from-yellow-50 via-red-100 to-pink-50",
    border: "border-red-700",
    accents: "text-red-800",
    motif: "💍",
    fontHeadline: "font-hindi",
  },
};

const defaultData = {
  groom: "Rahul Kaushik",
  bride: "Jaish",
  date: "रविवार, 21 सितम्बर 2025",
  time: "शाम 7:00 बजे से",
  venueName: "द महाराजा पैलेस",
  venueAddress: "NH-48, जयपुर, राजस्थान",
  rsvpNumbers: "+91 98xxxxxx01, +91 98xxxxxx02",
  contactNumbers: "+91 98xxxxxx03 (परिवार), +91 98xxxxxx04 (समन्वयक)",
  notes: "माता-पिता के आशीर्वाद से, हम आपको हमारे नए जीवन की शुरुआत में शामिल होने के लिए सादर आमंत्रित करते हैं।",
  wbcf: {
    welcome: "स्वागत • 6:15 PM",
    baraat: "बारात • 6:45 PM",
    ceremony: "वर्माला एवं फेरे • 8:00 PM",
    feast: "भोज • 9:30 PM",
  },
};

export default function WeddingCardGenerator() {
  const [themeKey, setThemeKey] = useState("Ganesh Ji");
  const [data, setData] = useState(defaultData);
  const [showWBCF, setShowWBCF] = useState(true);
  const [showRSVP, setShowRSVP] = useState(true);
  const [showContacts, setShowContacts] = useState(true);
  const [showNotes, setShowNotes] = useState(true);
  const [pageSide, setPageSide] = useState("Groom"); // groom / bride

  const theme = THEMES[themeKey];
  const cardRef = useRef(null);

  const headline = useMemo(() =>
    pageSide === "Groom"
      ? `${data.groom} ✦ ${data.bride}`
      : `${data.bride} ✦ ${data.groom}`,
    [data.groom, data.bride, pageSide]
  );

  const handleExport = async () => {
    const node = cardRef.current;
    if (!node) return;
    const canvas = await html2canvas(node, { scale: 2, useCORS: true, backgroundColor: null });
    const dataURL = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = `Wedding-Card-${Date.now()}.png`;
    link.href = dataURL;
    link.click();
  };

  const handleCopy = async () => {
    const text = `${headline}\n${data.date} | ${data.time}\n${data.venueName}, ${data.venueAddress}\nRSVP: ${data.rsvpNumbers}`;
    try {
      await navigator.clipboard.writeText(text);
      alert("Invitation text copied!");
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-slate-50 p-6 md:p-10 font-hindi">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <Card className="shadow-lg rounded-2xl">
          <CardHeader>
            <CardTitle className="text-2xl">Wedding Card Generator</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {/* Page Side Toggle */}
            <div className="flex items-center gap-4">
              <Label>Page Side</Label>
              <Button variant={pageSide === "Groom" ? "default" : "outline"} onClick={() => setPageSide("Groom")}>Groom Side</Button>
              <Button variant={pageSide === "Bride" ? "default" : "outline"} onClick={() => setPageSide("Bride")}>Bride Side</Button>
            </div>

            {/* Names */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Groom</Label>
                <Input value={data.groom} onChange={(e) => setData({ ...data, groom: e.target.value })} />
              </div>
              <div>
                <Label>Bride</Label>
                <Input value={data.bride} onChange={(e) => setData({ ...data, bride: e.target.value })} />
              </div>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Date</Label>
                <Input value={data.date} onChange={(e) => setData({ ...data, date: e.target.value })} />
              </div>
              <div>
                <Label>Time</Label>
                <Input value={data.time} onChange={(e) => setData({ ...data, time: e.target.value })} />
              </div>
            </div>

            {/* Venue */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Venue Name</Label>
                <Input value={data.venueName} onChange={(e) => setData({ ...data, venueName: e.target.value })} />
              </div>
              <div>
                <Label>Venue Address</Label>
                <Input value={data.venueAddress} onChange={(e) => setData({ ...data, venueAddress: e.target.value })} />
              </div>
            </div>

            {/* Theme Selector */}
            <div>
              <Label>Theme</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                {Object.keys(THEMES).map((k) => (
                  <button
                    key={k}
                    onClick={() => setThemeKey(k)}
                    className={`rounded-2xl border p-3 text-sm ${themeKey === k ? "ring-2 ring-offset-2" : "opacity-90"}`}
                    title={k}
                  >
                    <div className="h-8 w-full rounded-xl bg-gradient-to-br"></div>
                    <div className="mt-2 font-medium">{k}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-2">
              <Button onClick={handleExport} className="rounded-2xl shadow">
                <Download className="h-4 w-4 mr-2" /> Export PNG
              </Button>
              <Button variant="secondary" onClick={handleCopy} className="rounded-2xl">
                <Copy className="h-4 w-4 mr-2" /> Copy Invite Text
              </Button>
              <Button variant="outline" className="rounded-2xl" onClick={() => window.print()}>
                <Share2 className="h-4 w-4 mr-2" /> Print / Save PDF
              </Button>
              <Button variant="ghost" className="rounded-2xl" onClick={() => setThemeKey((prev) => {
                const keys = Object.keys(THEMES); const idx = keys.indexOf(prev); return keys[(idx + 1) % keys.length];
              })}>
                <Wand2 className="h-4 w-4 mr-2" /> Random Theme
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Live Preview */}
        <div className="flex items-stretch">
          <div className="w-full">
            <div className="mb-4 text-sm text-slate-600">Live Preview ({pageSide} Side)</div>
            <div
              ref={cardRef}
              className={`relative aspect-[3/4] w-full max-w-xl mx-auto rounded-3xl border ${theme.border} bg-gradient-to-br ${theme.bg} p-6 md:p-10 shadow-xl`}
            >
              {/* Ornamental corners */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute left-4 top-4 text-2xl opacity-70">{theme.motif}</div>
                <div className="absolute right-4 top-4 text-2xl opacity-70">{theme.motif}</div>
                <div className="absolute left-4 bottom-4 text-2xl opacity-70">{theme.motif}</div>
                <div className="absolute right-4 bottom-4 text-2xl opacity-70">{theme.motif}</div>
              </div>

              <div className="h-full w-full flex flex-col items-center justify-between">
                {/* Header */}
                <div className="text-center">
                  <div className={`tracking-wide ${theme.accents} ${theme.fontHeadline} text-lg`}>माता-पिता के आशीर्वाद से</div>
                  <h1 className={`mt-2 ${theme.fontHeadline} text-3xl md:text-4xl font-semibold`}>
                    {headline}
                  </h1>
                </div>

                {/* Details */}
                <div className="text-center space-y-2">
                  <div className="text-base md:text-lg">{data.date}</div>
                  <div className="text-sm md:text-base opacity-80">{data.time}</div>
                  <div className="mt-3 font-medium text-base md:text-lg">{data.venueName}</div>
                  <div className="text-sm md:text-base opacity-80">{data.venueAddress}</div>
                </div>

                {/* WBCF */}
                {showWBCF && (
                  <div className="w-full mt-2 grid grid-cols-2 gap-3 text-center text-xs md:text-sm">
                    <div className="border rounded-xl p-2">
                      <div className="font-semibold">स्वागत</div>
                      <div className="opacity-80">{data.wbcf.welcome}</div>
                    </div>
                    <div className="border rounded-xl p-2">
                      <div className="font-semibold">बारात</div>
                      <div className="opacity-80">{data.wbcf.baraat}</div>
                    </div>
                    <div className="border rounded-xl p-2">
                      <div className="font-semibold">विवाह</div>
                      <div className="opacity-80">{data.wbcf.ceremony}</div>
                    </div>
                    <div className="border rounded-xl p-2">
                      <div className="font-semibold">भोज</div>
                      <div className="opacity-80">{data.wbcf.feast}</div>
                    </div>
                  </div>
                )}

                {/* Notes */}
                {showNotes && (
                  <div className="text-center text-xs md:text-sm opacity-90 leading-relaxed px-2">
                    {data.notes}
                  </div>
                )}

                {/* RSVP & Contacts */}
                <div className="w-full space-y-1 text-center text-xs md:text-sm">
                  {showRSVP && (
                    <div>
                      <span className="font-medium">RSVP:</span> {data.rsvpNumbers}
                    </div>
                  )}
                  {showContacts && (
                    <div className="opacity-90">
                      <span className="font-medium">संपर्क:</span> {data.contactNumbers}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-4 text-center text-xs text-slate-500">Tip: Use “Print / Save PDF” for A4 or “Export PNG” for WhatsApp.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
