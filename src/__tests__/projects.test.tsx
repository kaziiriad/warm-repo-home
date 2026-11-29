import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ThemeProvider from "@/components/theme-provider";
import Projects from "@/components/portfolio/Projects";
import { projects } from "@/content/projects";

const wrap = (children: React.ReactNode) => (
  <MemoryRouter>
    <ThemeProvider>{children}</ThemeProvider>
  </MemoryRouter>
);

describe("Projects section", () => {
  it("renders a card per project", () => {
    render(wrap(<Projects />));
    for (const p of projects) {
      // Each title appears; private ones get a summary but still a title.
      expect(screen.getAllByText(p.title).length).toBeGreaterThan(0);
    }
  });

  it("surfaces repo link when present", () => {
    render(wrap(<Projects />));
    const elastikube = projects.find((p) => p.slug === "elastikube");
    const link = screen.getByLabelText(`Open ${elastikube!.title} on GitHub`);
    expect(link).toHaveAttribute("href", elastikube!.links!.repo);
  });

  it("does not render a repo link for private projects", () => {
    render(wrap(<Projects />));
    const privates = projects.filter((p) => p.status === "private");
    expect(privates.length).toBeGreaterThan(0);
    for (const priv of privates) {
      const label = `Open ${priv.title} on GitHub`;
      expect(screen.queryByLabelText(label)).toBeNull();
    }
  });
});