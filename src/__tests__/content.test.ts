import { describe, expect, it } from "vitest";
import { projects } from "@/content/projects";
import { stats } from "@/content/stats";
import { social } from "@/content/site";
import { experience } from "@/content/experience";
import { writing } from "@/content/writing";
import { skills } from "@/content/skills";

describe("content integrity", () => {
  it("every TelemetryStat is explicitly verified", () => {
    expect(stats.length).toBeGreaterThan(0);
    for (const s of stats) {
      expect(s.verified).toBe(true);
    }
  });

  it("does not contain fabricated uptime claims", () => {
    const blob = JSON.stringify({ stats, projects, experience, writing, social });
    expect(blob.toLowerCase()).not.toContain("99.9%");
    expect(blob).not.toContain("11 years");
    expect(blob.toLowerCase()).not.toContain("99.9 uptime");
  });

  it("uses only verified headline numbers from the README", () => {
    const values = stats.map((s) => s.value);
    expect(values).toContain("1.53ms");
    expect(values).toContain("99.82%");
    expect(values).toContain("60%");
  });

  it("project slugs are unique", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("every SocialLink uses a permissive URL or mailto", () => {
    const re = /^(https?:\/\/|mailto:|tel:)/;
    for (const s of social) {
      expect(s.href).toMatch(re);
    }
  });

  it("private projects have no public links", () => {
    const privates = projects.filter((p) => p.status === "private");
    for (const p of privates) {
      expect(p.links).toBeUndefined();
    }
  });

  it("experience entries have non-empty bullets and period", () => {
    for (const e of experience) {
      expect(e.period.length).toBeGreaterThan(0);
      expect(e.bullets.length).toBeGreaterThan(0);
    }
  });

  it("skill categories are unique", () => {
    const cats = skills.map((s) => s.category);
    expect(new Set(cats).size).toBe(cats.length);
  });
});