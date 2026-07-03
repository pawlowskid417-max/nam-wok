import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MapPin, Star, ShoppingBag, Utensils, Flame, ChevronLeft, ChevronRight, Leaf } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";

export const Route = createFileRoute("/")({
  component: Index,
});

type Dish = { id: string; name: string; price: string; description?: string; spicy?: number; tag?: string };

const MENU_DATA: Record<string, Dish[]> = {
  przekaski: [
    { id: "p1", name: "Sajgonki (3 szt.) z surówką", price: "14,00 zł" },
    { id: "p2", name: "Sajgonki z ryżem i surówką", price: "16,00 zł" },
    { id: "p3", name: "Sajgonki z frytkami / makaronem / ryżem smażonym i surówką", price: "18,00 zł" },
    { id: "p4", name: "Sajgonka (1 szt.)", price: "4,00 zł" },
  ],
  zupy: [
    { id: "z1", name: "Rosół z makaronem sojowym i kurczakiem", price: "10,00 zł" },
    { id: "z2", name: "Zupa bambusowa", price: "10,00 zł", description: "bambus, kurczak, jajko" },
    { id: "z3", name: "Zupa krewetkowa", price: "10,00 zł", description: "krewetki, warzywa, jajko, curry", spicy: 1 },
    { id: "z4", name: "Zupa po chińsku", price: "10,00 zł", description: "bambus, kurczak, warzywa, chilli, jajko", spicy: 1 },
  ],
  makaron: [
    { id: "m1", name: "Makaron chiński / Pad Thai z kurczakiem", price: "26,00 zł" },
    { id: "m2", name: "Makaron chiński / Pad Thai z karkówką", price: "26,00 zł" },
    { id: "m3", name: "Makaron chiński / Pad Thai z wołowiną", price: "28,00 zł" },
    { id: "m4", name: "Makaron chiński / Pad Thai z krewetkami", price: "30,00 zł" },
    { id: "m5", name: "Makaron chiński / Pad Thai rozmaitości (mix)", price: "29,00 zł" },
  ],
  udon: [
    { id: "u1", name: "Makaron sojowy / u-don z kurczakiem", price: "27,00 zł" },
    { id: "u2", name: "Makaron sojowy / u-don z karkówką", price: "27,00 zł" },
    { id: "u3", name: "Makaron sojowy / u-don z wołowiną", price: "29,00 zł" },
    { id: "u4", name: "Makaron sojowy / u-don z krewetkami", price: "31,00 zł" },
    { id: "u5", name: "Makaron sojowy / u-don rozmaitości (mix)", price: "30,00 zł" },
  ],
  kaczka: [
    { id: "k1", name: "Kaczka na chrupko", price: "34,00 zł", tag: "Polecamy" },
    { id: "k2", name: "Kaczka w pięciu smakach", price: "34,00 zł" },
    { id: "k3", name: "Kaczka słodko-kwaśna", price: "34,00 zł" },
    { id: "k4", name: "Kaczka pikantna", price: "34,00 zł", spicy: 2 },
    { id: "k5", name: "Kaczka z grzybami mun i bambusem", price: "34,00 zł" },
    { id: "k6", name: "Kaczka w sosie curry", price: "34,00 zł", spicy: 1 },
    { id: "k7", name: "Kaczka w sosie curry czerwonym", price: "34,00 zł", spicy: 2 },
    { id: "k8", name: "Kaczka w sosie curry zielonym", price: "34,00 zł", spicy: 2 },
    { id: "k9", name: "Kaczka po chińsku", price: "34,00 zł", spicy: 1 },
    { id: "k10", name: "Kaczka orientalna", price: "34,00 zł", spicy: 1 },
    { id: "k11", name: "Kaczka po tajlandzku (na gorącym półmisku)", price: "35,00 zł", spicy: 2, tag: "Szef Kuchni" },
    { id: "k12", name: "Kaczka po wietnamsku (z czosnkiem)", price: "34,00 zł" },
    { id: "k13", name: "Kaczka teriyaki", price: "34,00 zł" },
  ],
  kurczak: [
    { id: "ch1", name: "Kurczak na chrupko", price: "26,00 zł", tag: "Klasyk" },
    { id: "ch2", name: "Kurczak w pięciu smakach", price: "26,00 zł" },
    { id: "ch3", name: "Kurczak w cieście", price: "26,00 zł" },
    { id: "ch4", name: "Kurczak słodko-kwaśny", price: "26,00 zł" },
    { id: "ch5", name: "Kurczak w sosie curry", price: "26,00 zł", spicy: 1 },
    { id: "ch6", name: "Kurczak w sosie curry czerwonym", price: "26,00 zł", spicy: 2 },
    { id: "ch7", name: "Kurczak w sosie curry zielonym", price: "26,00 zł", spicy: 2 },
    { id: "ch8", name: "Kurczak po chińsku", price: "26,00 zł", spicy: 1 },
    { id: "ch9", name: "Kurczak z grzybami mun i bambusem", price: "26,00 zł" },
    { id: "ch10", name: "Kurczak HA (mix warzyw)", price: "26,00 zł" },
    { id: "ch11", name: "Kurczak z brokułami", price: "26,00 zł" },
    { id: "ch12", name: "Kurczak pikantny", price: "26,00 zł", spicy: 2 },
    { id: "ch13", name: "Kurczak orientalny", price: "26,00 zł", spicy: 1 },
    { id: "ch14", name: "Kurczak po indyjsku (w cieście)", price: "27,00 zł", spicy: 1 },
    { id: "ch15", name: "King Kong (w cieście)", price: "27,00 zł", spicy: 1 },
    { id: "ch16", name: "Kurczak po tajlandzku (na gorącym półmisku)", price: "28,00 zł", spicy: 2 },
    { id: "ch17", name: "Kurczak w cieście + dowolny sos z warzywami", price: "30,00 zł" },
    { id: "ch18", name: "Kurczak na chrupko + dowolny sos z warzywami", price: "31,00 zł" },
  ],
  ryz: [
    { id: "r1", name: "Ryż smażony z kurczakiem", price: "26,00 zł" },
    { id: "r2", name: "Ryż smażony z karkówką", price: "26,00 zł" },
    { id: "r3", name: "Ryż smażony z wołowiną", price: "28,00 zł" },
    { id: "r4", name: "Ryż smażony z krewetkami", price: "30,00 zł" },
    { id: "r5", name: "Ryż smażony rozmaitości (mix)", price: "29,00 zł" },
  ],
  wolowina: [
    { id: "b1", name: "Wołowina HA (mix warzyw)", price: "29,00 zł" },
    { id: "b2", name: "Wołowina pikantna", price: "29,00 zł", spicy: 2, tag: "Ostre" },
    { id: "b3", name: "Wołowina w pięciu smakach", price: "29,00 zł" },
    { id: "b4", name: "Wołowina w sosie curry", price: "29,00 zł", spicy: 1 },
    { id: "b5", name: "Wołowina w sosie curry czerwonym", price: "29,00 zł", spicy: 2 },
    { id: "b6", name: "Wołowina w sosie curry zielonym", price: "29,00 zł", spicy: 2 },
    { id: "b7", name: "Wołowina słodko-kwaśna", price: "29,00 zł" },
    { id: "b8", name: "Wołowina z brokułami", price: "29,00 zł" },
    { id: "b9", name: "Wołowina orientalna", price: "29,00 zł", spicy: 1 },
    { id: "b10", name: "Wołowina z grzybami mun i bambusem", price: "29,00 zł" },
    { id: "b11", name: "Wołowina po tajlandzku (na gorącym półmisku)", price: "30,00 zł", spicy: 2 },
  ],
  karkowka: [
    { id: "kk1", name: "Karkówka w pięciu smakach", price: "26,00 zł" },
    { id: "kk2", name: "Karkówka słodko-kwaśna", price: "26,00 zł" },
    { id: "kk3", name: "Karkówka w sosie curry", price: "26,00 zł", spicy: 1 },
    { id: "kk4", name: "Karkówka w sosie curry czerwonym", price: "26,00 zł", spicy: 2 },
    { id: "kk5", name: "Karkówka w sosie curry zielonym", price: "26,00 zł", spicy: 2 },
    { id: "kk6", name: "Karkówka HA (mix warzyw)", price: "26,00 zł" },
    { id: "kk7", name: "Karkówka z brokułami", price: "26,00 zł" },
    { id: "kk8", name: "Karkówka pikantna", price: "26,00 zł", spicy: 2 },
    { id: "kk9", name: "Karkówka z grzybami mun i bambusem", price: "26,00 zł" },
    { id: "kk10", name: "Karkówka orientalna", price: "26,00 zł", spicy: 1 },
    { id: "kk11", name: "Karkówka po tajlandzku (na gorącym półmisku)", price: "27,00 zł", spicy: 2 },
  ],
  ryby: [
    { id: "f1", name: "Mintaj w pięciu smakach", price: "26,00 zł" },
    { id: "f2", name: "Mintaj pikantny", price: "26,00 zł", spicy: 2 },
    { id: "f3", name: "Mintaj słodko-kwaśny", price: "26,00 zł" },
    { id: "f4", name: "Mintaj w cieście", price: "26,00 zł" },
    { id: "f5", name: "Mintaj na chrupko", price: "26,00 zł" },
    { id: "f6", name: "Mintaj w sosie curry", price: "26,00 zł", spicy: 1 },
    { id: "f7", name: "Mintaj w sosie curry czerwonym", price: "26,00 zł", spicy: 2 },
    { id: "f8", name: "Mintaj w sosie curry zielonym", price: "26,00 zł", spicy: 2 },
    { id: "f9", name: "Mintaj z brokułami", price: "26,00 zł" },
    { id: "f10", name: "Mintaj z warzywami", price: "26,00 zł" },
    { id: "f11", name: "Mintaj z grzybami mun i bambusem", price: "26,00 zł" },
    { id: "f12", name: "Mintaj orientalny", price: "26,00 zł", spicy: 1 },
    { id: "f13", name: "Mintaj po tajlandzku (na gorącym półmisku)", price: "27,00 zł", spicy: 2 },
  ],
  wege: [
    { id: "w1", name: "Ryż smażony z warzywami", price: "19,00 zł" },
    { id: "w2", name: "Warzywa smażone", price: "19,00 zł" },
    { id: "w3", name: "Makaron chiński z warzywami", price: "20,00 zł" },
    { id: "w4", name: "Pad Thai z warzywami", price: "20,00 zł" },
    { id: "w5", name: "Udon z warzywami", price: "20,00 zł" },
    { id: "w6", name: "Makaron sojowy z warzywami", price: "20,00 zł" },
    { id: "w7", name: "Tofu z dowolnym sosem", price: "23,00 zł" },
    { id: "w8", name: "Ryż smażony z tofu", price: "23,00 zł" },
    { id: "w9", name: "Makaron chiński z tofu", price: "23,00 zł" },
    { id: "w10", name: "Pad Thai z tofu", price: "23,00 zł" },
    { id: "w11", name: "Makaron sojowy z tofu", price: "23,00 zł" },
    { id: "w12", name: "Udon z tofu", price: "23,00 zł" },
  ],
  krewetki: [
    { id: "kr1", name: "Krewetki Królewskie w pięciu smakach", price: "32,00 zł" },
    { id: "kr2", name: "Krewetki Królewskie w sosie curry", price: "32,00 zł", spicy: 1 },
    { id: "kr3", name: "Krewetki Królewskie w sosie curry czerwonym", price: "32,00 zł", spicy: 2 },
    { id: "kr4", name: "Krewetki Królewskie w sosie curry zielonym", price: "32,00 zł", spicy: 2 },
    { id: "kr5", name: "Krewetki Królewskie słodko-kwaśne", price: "32,00 zł" },
    { id: "kr6", name: "Krewetki Królewskie z grzybami mun i bambusem", price: "32,00 zł" },
    { id: "kr7", name: "Krewetki Królewskie z warzywami", price: "32,00 zł" },
    { id: "kr8", name: "Krewetki Królewskie w cieście", price: "32,00 zł" },
    { id: "kr9", name: "Krewetki Królewskie po chińsku", price: "32,00 zł", spicy: 1 },
    { id: "kr10", name: "Krewetki Królewskie orientalne", price: "32,00 zł", spicy: 1 },
    { id: "kr11", name: "Krewetki Królewskie po tajlandzku (na gorącym półmisku)", price: "33,00 zł", spicy: 2 },
  ],
  dodatki: [
    { id: "d1", name: "Frytki", price: "5,00 zł" },
    { id: "d2", name: "Frytki (osobna porcja)", price: "8,00 zł" },
    { id: "d3", name: "Ryż (dodatkowa porcja)", price: "3,00 zł" },
    { id: "d4", name: "Surówka (dodatkowa porcja)", price: "3,00 zł" },
    { id: "d5", name: "Makaron chiński smażony", price: "5,00 zł" },
    { id: "d6", name: "Ryż smażony", price: "5,00 zł" },
    { id: "d7", name: "Makaron sojowy gotowany", price: "5,00 zł" },
    { id: "d8", name: "Dodatkowy sos / keczup", price: "1,00 zł" },
    { id: "d9", name: "Dodatkowy kurczak", price: "17,00 zł" },
    { id: "d10", name: "Dodatkowa wołowina", price: "18,00 zł" },
    { id: "d11", name: "Dodatkowe krewetki", price: "22,00 zł" },
    { id: "d12", name: "Makaron udon", price: "8,00 zł" },
    { id: "d13", name: "Sos z warzywami", price: "5,00 zł" },
  ],
  napoje: [
    { id: "n1", name: "Woda 0,5 l", price: "4,00 zł" },
    { id: "n2", name: "Sok Cappy 0,33 l", price: "5,00 zł" },
    { id: "n3", name: "Coca-Cola / Fanta / Sprite / Fuzetea 0,5 l", price: "7,00 zł" },
    { id: "n4", name: "Piwo bezalkoholowe", price: "7,00 zł" },
    { id: "n5", name: "Coca-Cola 0,25 l", price: "5,00 zł" },
    { id: "n6", name: "Napój Sagiko", price: "7,00 zł" },
    { id: "n7", name: "Herbata", price: "5,00 zł" },
  ],
};

const CATEGORIES: { id: keyof typeof MENU_DATA; label: string }[] = [
  { id: "przekaski", label: "Przekąski" },
  { id: "zupy", label: "Zupy" },
  { id: "makaron", label: "Makaron / Pad Thai" },
  { id: "udon", label: "Sojowy / U-don" },
  { id: "kaczka", label: "Kaczka" },
  { id: "kurczak", label: "Kurczak" },
  { id: "ryz", label: "Ryż smażony" },
  { id: "wolowina", label: "Wołowina" },
  { id: "karkowka", label: "Karkówka" },
  { id: "ryby", label: "Ryby (mintaj)" },
  { id: "wege", label: "Wegetariańskie" },
  { id: "krewetki", label: "Krewetki Królewskie" },
  { id: "dodatki", label: "Dodatki" },
  { id: "napoje", label: "Napoje" },
];

const REVIEWS = [
  { id: 1, author: "EddyxDeaf", platform: "Google", rating: 5, text: "Jedzenie bardzo dobre, wszystko świeże i smaczne. Miejsce przede wszystkim czyste i z klimatem, obsługa bardzo miła." },
  { id: 2, author: "Wiola K", platform: "Google", rating: 5, text: "Bardzo lubimy z mężem kuchnię azjatycką i szczerze przyznam, że jestem mile zaskoczona jakością dań." },
  { id: 3, author: "Im Secret", platform: "Google", rating: 4, text: "Zupy bardzo w porządku, duże porcje i głęboki azjatycki bulion. Pysznie doprawione." },
  { id: 4, author: "Marek W.", platform: "Pyszne.pl", rating: 5, text: "Zamawiam regularnie od kilku miesięcy. Zawsze punktualnie, zawsze gorące. Kaczka na chrupko to absolutny top!" },
  { id: 5, author: "Kasia N.", platform: "Google", rating: 5, text: "Pad Thai z krewetkami – obłędny. Autentyczny smak, duże porcje. Zdecydowanie wracamy!" },
];

// Layer 1 – fine grain noise (paper/film texture)
const NOISE_URL =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.72' numOctaves='4' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

// Layer 2 – subtle diagonal cross-hatch lines
const HATCH_URL =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><path d='M-2 2l4-4M0 40L40 0M38 42l4-4' stroke='%23ffffff' stroke-width='0.4' stroke-opacity='0.18'/></svg>\")";

// Layer 3 – micro dot grid
const DOTS_URL =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='20' height='20'><circle cx='1' cy='1' r='0.7' fill='%23ffffff' fill-opacity='0.10'/></svg>\")";

function SpicyBadge({ level }: { level: number }) {
  const colorClass =
    level === 1
      ? "text-orange-400 fill-orange-400"
      : level === 2
      ? "text-red-500 fill-red-500"
      : "text-red-700 fill-red-700";

  return (
    <div className="absolute top-4 right-4 flex items-center gap-1">
      {Array.from({ length: 3 }).map((_, i) => {
        const active = i < level;
        return (
          <Flame
            key={i}
            className={`h-4 w-4 transition-all ${
              active ? colorClass : "text-white/20 fill-white/20 opacity-30"
            }`}
          />
        );
      })}
    </div>
  );
}

function VegeBadge() {
  return (
    <div className="absolute top-4 right-4 flex items-center gap-1">
      <Leaf className="h-4 w-4 text-emerald-400 fill-emerald-400" />
      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">Vege</span>
    </div>
  );
}

function ReviewsCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    slidesToScroll: 1,
    breakpoints: {
      "(min-width: 768px)": { slidesToScroll: 1 },
    },
    align: "start",
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isHoveredRef = useRef(false);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  // Autoplay logic
  const startAutoplay = useCallback(() => {
    if (autoplayRef.current) clearInterval(autoplayRef.current);
    autoplayRef.current = setInterval(() => {
      if (!isHoveredRef.current && emblaApi) {
        emblaApi.scrollNext();
      }
    }, 5500);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    startAutoplay();
    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, [startAutoplay]);

  return (
    <div
      className="relative"
      onMouseEnter={() => { isHoveredRef.current = true; }}
      onMouseLeave={() => { isHoveredRef.current = false; }}
    >
      {/* Navigation arrows */}
      <button
        id="reviews-prev"
        onClick={scrollPrev}
        className="absolute -left-5 md:-left-12 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full border border-[#ECA835]/40 bg-[#0c2217]/80 backdrop-blur-sm flex items-center justify-center text-[#ECA835] hover:bg-[#ECA835]/20 hover:border-[#ECA835] transition-all duration-300"
        aria-label="Poprzednia opinia"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        id="reviews-next"
        onClick={scrollNext}
        className="absolute -right-5 md:-right-12 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full border border-[#ECA835]/40 bg-[#0c2217]/80 backdrop-blur-sm flex items-center justify-center text-[#ECA835] hover:bg-[#ECA835]/20 hover:border-[#ECA835] transition-all duration-300"
        aria-label="Następna opinia"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Embla viewport */}
      <div ref={emblaRef} className="overflow-hidden -mx-4 px-4 -my-8 py-8">
        <div className="flex -ml-6">
          {REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="flex-none w-full md:w-1/2 lg:w-1/3 shrink-0 pl-6"
            >
              <div className="relative rounded-xl bg-[#121e18] p-8 border border-white/5 shadow-[0_10px_30px_rgba(0,0,0,0.15)] hover:-translate-y-1 hover:border-[#ECA835]/50 hover:shadow-[0_20px_40px_-15px_rgba(236,168,53,0.35)] transition-all duration-300 h-full">
                <div className="flex text-[#ECA835] mb-4">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star className="h-4 w-4 fill-current" key={i} />
                  ))}
                </div>
                <p className="text-white/70 italic text-sm leading-relaxed mb-6">"{rev.text}"</p>
                <div className="flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="font-serif text-[#ECA835]">{rev.author}</span>
                  <span className="text-[10px] uppercase tracking-wider text-white/40">{rev.platform}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dot pagination */}
      <div className="flex justify-center gap-2 mt-8">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            id={`review-dot-${index}`}
            onClick={() => scrollTo(index)}
            aria-label={`Opinia ${index + 1}`}
            className={`rounded-full transition-all duration-300 ${
              index === selectedIndex
                ? "w-6 h-2 bg-[#ECA835]"
                : "w-2 h-2 bg-white/20 hover:bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function Index() {
  const [activeCategory, setActiveCategory] = useState<keyof typeof MENU_DATA>("kaczka");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const dishes = MENU_DATA[activeCategory];

  return (
    <div
      className="min-h-screen text-white font-sans selection:bg-[#ECA835] selection:text-[#092E1B]"
      style={{ background: "radial-gradient(circle at center, #163826 0%, #0c2217 100%)" }}
    >
      {/* Texture layer 1 – grain noise */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{ backgroundImage: NOISE_URL, opacity: 0.045, backgroundRepeat: "repeat" }}
      />
      {/* Texture layer 2 – diagonal hatch */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{ backgroundImage: HATCH_URL, opacity: 0.25, backgroundRepeat: "repeat" }}
      />
      {/* Texture layer 3 – dot grid */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{ backgroundImage: DOTS_URL, opacity: 0.35, backgroundRepeat: "repeat" }}
      />

      <motion.a
        href="https://www.pyszne.pl"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#ECA835] text-[#092E1B] px-6 py-4 rounded-full font-bold shadow-[0_10px_40px_-8px_rgba(236,168,53,0.6)] hover:bg-[#fcd07f] hover:-translate-y-0.5 transition-all duration-300"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, type: "spring" }}
      >
        <ShoppingBag className="h-5 w-5" />
        <span className="hidden sm:inline">Zamów z dostawą</span>
      </motion.a>

      <header
        className={`fixed w-full z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[#0c2217]/95 backdrop-blur-md py-4 shadow-[0_4px_30px_rgba(0,0,0,0.3)] border-b border-[#ECA835]/15"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="#top" className="flex items-center space-x-3">
            <Utensils className="h-6 w-6 text-[#ECA835]" />
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-serif tracking-[0.15em] text-[#ECA835] uppercase">Nam Wok</span>
              <span className="text-[8px] md:text-[10px] tracking-[0.25em] text-white/70 uppercase">Kuchnia Orientalna</span>
            </div>
          </a>
          <nav className="hidden md:flex items-center space-x-10 text-sm font-medium tracking-widest uppercase">
            <a href="#menu" className="text-white hover:text-[#ECA835] transition-colors">Menu</a>
            <a href="#opinie" className="text-white hover:text-[#ECA835] transition-colors">Opinie</a>
            <a href="#kontakt" className="text-white hover:text-[#ECA835] transition-colors">Kontakt</a>
          </nav>
          <a
            href="tel:533692714"
            className="hidden md:flex items-center gap-2 text-[#ECA835] border border-[#ECA835] px-5 py-2 rounded-full hover:bg-[#ECA835] hover:text-[#092E1B] transition-colors text-sm font-semibold tracking-wider"
          >
            <Phone className="h-4 w-4" />
            <span>533 692 714</span>
          </a>
        </div>
      </header>

      {/* HERO */}
      <section
        id="top"
        className="relative z-10 min-h-[92vh] flex items-center justify-center pt-20 overflow-hidden"
      >
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(236,168,53,0.08)_0%,transparent_65%)]" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <span className="text-[#ECA835] text-xs md:text-sm font-bold tracking-[0.4em] uppercase block mb-6">
              Lubań · Dąbrowskiego 39/a
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-8 leading-tight">
              Prawdziwy smak
              <br />
              <span className="italic font-light text-[#ECA835]">Orientu</span>
            </h1>
            <p className="text-white/70 text-lg md:text-xl font-light max-w-2xl mx-auto mb-12 leading-relaxed">
              Odkryj mistrzowskie kompozycje kulinarne. Potrawy przygotowywane na żywym ogniu z użyciem autentycznych
              przypraw, które przeniosą Cię prosto do serca Azji.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a
                href="#menu"
                className="w-full sm:w-auto px-10 py-4 bg-[#ECA835] text-[#092E1B] font-bold uppercase tracking-widest text-sm hover:bg-white hover:-translate-y-0.5 transition-all duration-300 shadow-[0_10px_30px_-10px_rgba(236,168,53,0.7)] text-center rounded-sm"
              >
                Zobacz Menu
              </a>
              <a
                href="https://www.pyszne.pl"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-10 py-4 border border-[#ECA835] text-[#ECA835] font-bold uppercase tracking-widest text-sm hover:bg-[#ECA835]/10 hover:-translate-y-0.5 transition-all duration-300 text-center rounded-sm"
              >
                Zamów Online
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Separator */}
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div style={{ borderTop: "1px solid rgba(212, 175, 55, 0.15)" }} />
      </div>

      {/* MENU */}
      <section id="menu" className="relative z-10 py-32">
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-[#ECA835] text-xs font-bold tracking-[0.4em] uppercase block mb-4">Carte du jour</span>
            <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">Nasze Menu</h2>
            <div className="w-24 h-0.5 bg-[#ECA835] mx-auto"></div>
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
              {CATEGORIES.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`cursor-pointer px-5 py-2.5 rounded-full text-xs md:text-sm uppercase tracking-widest font-medium transition-all duration-300 border ${
                      isActive
                        ? "bg-[#ECA835] text-[#092E1B] border-[#ECA835] shadow-[0_8px_24px_-8px_rgba(236,168,53,0.7)]"
                        : "bg-transparent text-white/60 border-white/15 hover:text-[#ECA835] hover:border-[#ECA835]/60 hover:bg-[#ECA835]/5"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
          </div>

          {/* Dish tiles */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {dishes.map((dish, index) => (
                <motion.article
                  key={dish.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3) }}
                  className={`group relative rounded-xl p-6 min-h-[160px] flex flex-col justify-between transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.15)] hover:-translate-y-1 border border-white/5 border-t-2 ${
                    dish.spicy && dish.spicy > 0
                      ? `bg-[#121e18] ${
                          dish.spicy === 1
                            ? "border-t-orange-400"
                            : dish.spicy === 2
                            ? "border-t-red-500"
                            : "border-t-red-700"
                        } hover:shadow-[0_20px_40px_-15px_rgba(236,168,53,0.35)]`
                      : activeCategory === "wege"
                      ? "bg-[#111a15] border-t-emerald-500 hover:shadow-[0_20px_40px_-15px_rgba(16,185,129,0.25)]"
                      : "bg-[#121e18] border-t-[#ECA835]/30 hover:shadow-[0_20px_40px_-15px_rgba(236,168,53,0.35)]"
                  }`}
                >
                  {activeCategory === "wege" && !dish.spicy ? (
                    <VegeBadge />
                  ) : (
                    <SpicyBadge level={dish.spicy || 0} />
                  )}

                  <div>
                    <h3
                      className={`text-lg md:text-xl font-serif leading-snug pr-20 mb-2 ${
                        dish.spicy && dish.spicy >= 2
                          ? "text-red-300"
                          : dish.spicy === 1
                          ? "text-orange-300"
                          : "text-[#ECA835]"
                      }`}
                    >
                      {dish.name}
                    </h3>
                    {dish.description && (
                      <p className="text-xs text-white/55 leading-relaxed italic pr-12">{dish.description}</p>
                    )}
                  </div>

                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-dashed border-white/10">
                    {dish.tag ? (
                      <span className="text-[10px] uppercase tracking-widest border border-[#ECA835]/60 text-[#ECA835] px-2 py-1 rounded-sm">
                        {dish.tag}
                      </span>
                    ) : (
                      <span className="text-[10px] uppercase tracking-widest text-white/30">Nam Wok</span>
                    )}
                    <span className="text-lg font-medium text-white whitespace-nowrap font-serif">{dish.price}</span>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>

          <p className="mt-12 text-center text-xs md:text-sm text-white/50 tracking-wider italic max-w-2xl mx-auto">
            Każde danie podajemy z ryżem i surówką w zestawie. Większość dań może zostać przyrządzona w wersji ostrej
            lub łagodnej. Opakowanie 1 zł.
          </p>
        </div>
      </section>

      {/* Separator */}
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div style={{ borderTop: "1px solid rgba(212, 175, 55, 0.15)" }} />
      </div>

      {/* REVIEWS */}
      <section id="opinie" className="relative z-10 py-32">
        <div className="max-w-6xl mx-auto px-6 md:px-16">
          <div className="text-center mb-16">
            <span className="text-[#ECA835] text-xs font-bold tracking-[0.4em] uppercase block mb-4">Recenzje</span>
            <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">Głos Gości</h2>
            <div className="w-24 h-0.5 bg-[#ECA835] mx-auto mb-8"></div>
            <div className="flex justify-center items-center space-x-8 text-sm tracking-widest uppercase">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-serif text-[#ECA835]">4.8</span>
                <span className="text-white/60">Pyszne.pl</span>
              </div>
              <div className="w-px h-10 bg-white/20"></div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-serif text-[#ECA835]">4.5</span>
                <span className="text-white/60">Google</span>
              </div>
            </div>
          </div>

          <ReviewsCarousel />
        </div>
      </section>

      {/* Separator */}
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div style={{ borderTop: "1px solid rgba(212, 175, 55, 0.15)" }} />
      </div>

      {/* FOOTER */}
      <footer id="kontakt" className="relative z-10 pt-20 pb-10">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-white/10 pb-12 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <Utensils className="h-5 w-5 text-[#ECA835]" />
              <span className="text-xl font-serif tracking-widest text-[#ECA835] uppercase">Nam Wok</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Autentyczna kuchnia azjatycka. Tworzymy smaki, do których chce się wracać. Szybki odbiór osobisty i
              dostawa na terenie miasta.
            </p>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-6">Kontakt</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-[#ECA835] shrink-0" />
                <span>
                  Jarosława Dąbrowskiego 39/a
                  <br />
                  59-800 Lubań
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-[#ECA835]" />
                <span className="text-[#ECA835] font-semibold">533 692 714</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-6">Godziny Otwarcia</h4>
            <ul className="space-y-3 text-white/60 text-sm">
              <li className="flex justify-between">
                <span>Poniedziałek – Niedziela</span>
                <span className="text-white">11:00 – 21:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 text-center text-white/30 text-xs tracking-wider">
          © 2026 NAM WOK Lubań. Wszelkie prawa zastrzeżone.
        </div>
      </footer>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `,
        }}
      />
    </div>
  );
}
