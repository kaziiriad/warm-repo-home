import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import SectionHeading from "@/components/section-heading";
import ThemeProvider from "@/components/theme-provider";
import ThemeToggle from "@/components/theme-toggle";
import Navbar from "@/components/portfolio/Navbar";

const wrap = (children: React.ReactNode) => (
  <MemoryRouter>
    <ThemeProvider>{children}</ThemeProvider>
  </MemoryRouter>
);

describe("SectionHeading", () => {
  it("renders title and highlight", () => {
    render(
      <SectionHeading id="test-heading" eyebrow="$ test" title="Hello" highlight="world" />,
    );
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Hello");
    expect(screen.getByText("world")).toBeInTheDocument();
    expect(screen.getByText("$ test")).toBeInTheDocument();
  });
});

describe("ThemeToggle", () => {
  it("renders without crashing and exposes an accessible label", () => {
    render(wrap(<ThemeToggle />));
    const btn = screen.getByRole("button");
    expect(btn).toHaveAttribute("aria-label");
  });
});

describe("Navbar", () => {
  it("renders nav items with section anchors", () => {
    render(wrap(<Navbar />));
    const links = screen.getAllByRole("link");
    const aboutLink = links.find((l) => l.getAttribute("href") === "#about");
    expect(aboutLink).toBeDefined();
  });
});