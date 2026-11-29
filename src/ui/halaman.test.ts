import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { memuatKataTerlarang } from "@/cek";
import Beranda from "@/app/page";
import Modus from "@/app/modus/page";
import Telanjur from "@/app/telanjur/page";
import { TAUTAN_HALAMAN } from "./halaman";

const teksSaja = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
const tingkatJudul = (html: string) => [...html.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));

describe.each([
  ["beranda", "/", Beranda],
  ["modus", "/modus", Modus],
  ["telanjur", "/telanjur", Telanjur],
] as [string, string, ComponentType][])("halaman %s", (_nama, href, Halaman) => {
  const html = renderToStaticMarkup(createElement(Halaman));

  it("punya tepat satu h1 dan heading tidak melompat tingkat", () => {
    const tingkat = tingkatJudul(html);
    expect(tingkat.filter((t) => t === 1)).toHaveLength(1);
    expect(tingkat[0]).toBe(1);
    for (let i = 1; i < tingkat.length; i++) expect(tingkat[i] - tingkat[i - 1]).toBeLessThanOrEqual(1);
  });

  it("tidak memuat kata terlarang", () => {
    expect(memuatKataTerlarang(teksSaja(html))).toBe(false);
  });

  it("menautkan semua halaman dari navigasi dan menandai halaman aktif", () => {
    for (const t of TAUTAN_HALAMAN) expect(html).toContain(`href="${t.href}"`);
    if (href === "/") return;
    const aktif = [...html.matchAll(/<a\b[^>]*aria-current="page"[^>]*>/g)].map((m) => m[0]);
    expect(aktif.length).toBeGreaterThan(0);
    for (const tag of aktif) expect(tag).toContain(`href="${href}"`);
  });
});
