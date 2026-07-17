import { describe, expect, it, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import AnimatedSection from "@/components/animated-section";

const setMatchMedia = (reduce: boolean) => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches: reduce,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
};

describe("AnimatedSection", () => {
  beforeEach(() => setMatchMedia(false));

  it("renders children when motion is allowed", () => {
    render(<AnimatedSection>Hello</AnimatedSection>);
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });

  it("renders plain children when prefers-reduced-motion is set", () => {
    setMatchMedia(true);
    render(<AnimatedSection className="motionless">Hello</AnimatedSection>);
    const node = screen.getByText("Hello");
    expect(node.parentElement?.tagName).toBe("DIV");
  });
});