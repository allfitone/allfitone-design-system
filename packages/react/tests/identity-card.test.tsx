import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { IdentityCard } from "../src/components/identity-card.js";

/**
 * The card says who a person is and nothing else. What these defend is that it
 * stays that way: her name is a heading, the words are the product's, and a part
 * nobody passed leaves no empty box behind.
 */
afterEach(cleanup);

const slot = (root: HTMLElement, name: string) =>
  root.querySelector(`[data-slot="identity-card${name}"]`);

describe("IdentityCard", () => {
  it("names the person as a heading at the level it is given", () => {
    render(<IdentityCard as="h3" label="Fitness ID" name="Ana Álvarez" />);

    expect(screen.getByRole("heading", { level: 3, name: "Ana Álvarez" })).toBeDefined();
  });

  it("is a second-level heading when nobody says otherwise", () => {
    render(<IdentityCard label="Fitness ID" name="Ana Álvarez" />);

    expect(screen.getByRole("heading", { level: 2 })).toBeDefined();
  });

  it("keeps the mark out of the way of a screen reader", () => {
    const { container } = render(<IdentityCard label="Fitness ID" name="Ana Álvarez" />);

    expect(screen.queryByRole("img")).toBeNull();
    expect(container.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
    expect(container.querySelector("img")).toBeNull();
  });

  it("stays dark on either theme", () => {
    const { container } = render(
      <div data-afo-theme="light">
        <IdentityCard label="Fitness ID" name="Ana Álvarez" />
      </div>
    );

    expect(slot(container, "")?.getAttribute("data-afo-theme")).toBe("dark");
  });

  it("draws only the parts it was given", () => {
    const { container, rerender } = render(
      <IdentityCard label="Fitness ID" name="Ana Álvarez" />
    );
    expect(slot(container, "-line")).toBeNull();
    expect(slot(container, "-trailing")).toBeNull();

    rerender(
      <IdentityCard label="Fitness ID" name="Ana Álvarez" line="Cliente desde 2026" trailing="A cargo" />
    );
    expect(slot(container, "-line")?.textContent).toBe("Cliente desde 2026");
    expect(slot(container, "-trailing")?.textContent).toBe("A cargo");
  });

  it("forwards native attributes", () => {
    const { container } = render(
      <IdentityCard id="who" className="mt-4" label="Fitness ID" name="Ana Álvarez" />
    );

    expect(slot(container, "")?.id).toBe("who");
    expect(slot(container, "")?.className).toContain("mt-4");
  });
});
