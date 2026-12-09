/**
 * `CodeField` is one real input over boxes drawn for the eye. jsdom applies no
 * stylesheet, so these assert the contract where it lives: one named input,
 * digits only, autofill hints, hidden boxes and the error relationship.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CodeField } from "../src/components/code-field.js";

afterEach(cleanup);

// vitest runs from the package root, and under jsdom the module URL is not a file URL.
const stylesheet = readFileSync(resolve("src/styles/globals.css"), "utf8");

function Controlled(props: { initial?: string; length?: number; error?: string }) {
  const [value, setValue] = useState(props.initial ?? "");
  return (
    <CodeField
      label="Código de verificación"
      value={value}
      onValueChange={setValue}
      length={props.length}
      error={props.error}
    />
  );
}

function boxes(container: HTMLElement) {
  return Array.from(container.querySelectorAll('[data-slot="code-field-box"]'));
}

describe("CodeField", () => {
  it("is one input named by its label, which is never drawn", () => {
    const { container } = render(<Controlled />);

    const inputs = screen.getAllByRole("textbox");
    expect(inputs).toHaveLength(1);
    expect(inputs[0]).toHaveAccessibleName("Código de verificación");
    expect(container).not.toHaveTextContent("Código de verificación");
  });

  it("asks for a numeric keyboard and the one-time-code autofill", () => {
    render(<Controlled />);

    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("inputmode", "numeric");
    expect(input).toHaveAttribute("autocomplete", "one-time-code");
    expect(input).toHaveAttribute("maxlength", "6");
  });

  it("draws six boxes by default, hidden from assistive technology", () => {
    const { container } = render(<Controlled />);

    expect(boxes(container)).toHaveLength(6);
    expect(container.querySelector('[data-slot="code-field-boxes"]')).toHaveAttribute("aria-hidden", "true");
  });

  it("keeps digits only and never more than the length", () => {
    const onValueChange = vi.fn();
    render(<CodeField label="Código" value="" onValueChange={onValueChange} />);

    fireEvent.change(screen.getByRole("textbox"), { target: { value: "12a-34 5678" } });

    expect(onValueChange).toHaveBeenLastCalledWith("123456");
  });

  it("fills every box from one paste", () => {
    const { container } = render(<Controlled />);

    fireEvent.change(screen.getByRole("textbox"), { target: { value: "482913" } });

    expect(boxes(container).map((box) => box.textContent)).toEqual(["4", "8", "2", "9", "1", "3"]);
    expect(boxes(container).every((box) => box.hasAttribute("data-filled"))).toBe(true);
  });

  it("marks the box that receives the next digit", () => {
    const { container } = render(<Controlled initial="12" />);

    const active = boxes(container).map((box) => box.hasAttribute("data-active"));
    expect(active).toEqual([false, false, true, false, false, false]);
  });

  it("draws as many boxes as the length asks for", () => {
    const { container } = render(<Controlled length={4} />);

    expect(boxes(container)).toHaveLength(4);
    expect(screen.getByRole("textbox")).toHaveAttribute("maxlength", "4");
  });

  it("ties the error to the input and marks it invalid", () => {
    render(<Controlled error="Ese código no es correcto." />);

    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Ese código no es correcto.");
  });

  it("marks without a message when the error is empty", () => {
    const { container } = render(<Controlled error="" />);

    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
    expect(container.querySelector('[data-slot="code-field-error"]')).toBeNull();
  });

  it("shows focus on the active box, never as a ring around the invisible input", () => {
    // The generic slot ring is a box-shadow in `base`, which outranks utilities,
    // so only a rule in `components` can take it off the invisible input.
    expect(stylesheet).toMatch(/\[data-slot="code-field-input"\]:focus-visible \{\s+box-shadow: none;/);
    // The boxes are not siblings of the input, so the focus boundary is a stylesheet rule.
    expect(stylesheet).toMatch(
      /:focus-visible \+ \[data-slot="code-field-boxes"\] \[data-slot="code-field-box"\]\[data-active\] \{\s+border-color: var\(--ring\);/,
    );
  });

  it("has no accessibility violations, empty, filled or invalid", async () => {
    for (const props of [{}, { initial: "123456" }, { error: "Ese código no es correcto." }]) {
      const { container } = render(<Controlled {...props} />);
      expect(await axe(container)).toHaveNoViolations();
      cleanup();
    }
  });
});
