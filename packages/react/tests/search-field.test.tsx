/**
 * `SearchField` is a native search input whose clear mark is a button of ours.
 * jsdom applies no stylesheet, so hiding the browser's mark is asserted where it
 * is declared; the Explorer's browser tests look at the result.
 */
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { createRef, useState, type ComponentProps } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SearchField } from "../src/components/search-field.js";

afterEach(cleanup);

type ControlledProps = Partial<ComponentProps<typeof SearchField>> & { initial?: string };

function Controlled({ initial = "", onValueChange, ...props }: ControlledProps) {
  const [value, setValue] = useState(initial);
  return (
    <SearchField
      aria-label="Buscar planes"
      clearLabel="Borrar la búsqueda"
      {...props}
      value={value}
      onValueChange={(next) => {
        setValue(next);
        onValueChange?.(next);
      }}
    />
  );
}

const clear = () => screen.queryByRole("button", { name: "Borrar la búsqueda" });

describe("SearchField", () => {
  it("stays a native search input that reports its text on every keystroke", async () => {
    const onValueChange = vi.fn();
    render(<Controlled onValueChange={onValueChange} />);

    const input = screen.getByRole("searchbox", { name: "Buscar planes" });
    await userEvent.type(input, "ab");

    expect(input).toHaveAttribute("type", "search");
    expect(onValueChange.mock.calls).toEqual([["a"], ["ab"]]);
  });

  it("hides the browser's clear mark, which no theme can reach", () => {
    render(<Controlled initial="pilates" />);

    expect(screen.getByRole("searchbox")).toHaveClass("[&::-webkit-search-cancel-button]:hidden");
  });

  it("offers to clear only while there is text", async () => {
    render(<Controlled />);
    expect(clear()).toBeNull();

    await userEvent.type(screen.getByRole("searchbox"), "a");
    expect(clear()).toBeVisible();

    await userEvent.clear(screen.getByRole("searchbox"));
    expect(clear()).toBeNull();
  });

  it("empties the text and leaves the focus in the field", async () => {
    const onValueChange = vi.fn();
    render(<Controlled initial="pilates" onValueChange={onValueChange} />);

    await userEvent.click(clear()!);

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("");
    expect(screen.getByRole("searchbox")).toHaveValue("");
    expect(screen.getByRole("searchbox")).toHaveFocus();
  });

  it("clears from the keyboard as well", async () => {
    render(<Controlled initial="pilates" />);

    await userEvent.tab();
    await userEvent.tab();
    expect(clear()).toHaveFocus();
    await userEvent.keyboard("{Enter}");

    expect(screen.getByRole("searchbox")).toHaveFocus();
  });

  it("never blurs the field when the button is pressed", async () => {
    const onBlur = vi.fn();
    render(<Controlled initial="pilates" onBlur={onBlur} />);

    await userEvent.click(screen.getByRole("searchbox"));
    await userEvent.click(clear()!);

    expect(onBlur).not.toHaveBeenCalled();
  });

  it("does not submit the form around it", async () => {
    const onSubmit = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <Controlled initial="pilates" />
      </form>,
    );

    await userEvent.click(clear()!);

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("offers no clearing on a field that cannot change", () => {
    const { rerender } = render(<Controlled initial="pilates" disabled />);
    expect(clear()).toBeNull();

    rerender(<Controlled initial="pilates" readOnly />);
    expect(clear()).toBeNull();
  });

  it("sizes the whole field with className and hands the rest to the input", () => {
    const ref = createRef<HTMLInputElement>();
    const { container } = render(<Controlled ref={ref} className="max-w-sm" id="plans" maxLength={80} />);

    expect(container.firstElementChild).toHaveClass("max-w-sm");
    expect(ref.current).toBe(screen.getByRole("searchbox"));
    expect(ref.current).toHaveAttribute("id", "plans");
    expect(ref.current).toHaveAttribute("maxlength", "80");
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<Controlled initial="pilates" />);

    expect(await axe(container)).toHaveNoViolations();
  });
});
