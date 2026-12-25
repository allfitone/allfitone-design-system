import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import {
  AssistantCard,
  AssistantCardActions,
  AssistantCardContent,
  AssistantCardLabel,
  AssistantCardTitle,
} from "../src/components/assistant-card.js";
import { AssistantLine } from "../src/components/assistant-line.js";
import { AssistantMark } from "../src/components/assistant-mark.js";

/**
 * The assistant is known by its mark and its label, since the accent colour
 * belongs to the whole product. So what these defend is the drawing: each
 * state has to differ in shape, and the mark has to stay out of the way of a
 * screen reader unless somebody names it.
 */
afterEach(cleanup);

const arc = (root: HTMLElement) =>
  root.querySelector('[data-slot="assistant-mark-arc"]');

describe("AssistantMark", () => {
  it("is decorative until it is named", () => {
    const { container } = render(<AssistantMark />);
    const mark = container.querySelector('[data-slot="assistant-mark"]');

    expect(mark?.getAttribute("aria-hidden")).toBe("true");
    expect(mark?.getAttribute("role")).toBeNull();
  });

  it("is an image with a name when it is given one", () => {
    render(<AssistantMark label="Spot" />);

    expect(screen.getByRole("img", { name: "Spot" })).toBeDefined();
  });

  it("draws an open arc at rest and dims it", () => {
    const { container } = render(<AssistantMark state="rest" />);

    expect(arc(container)?.tagName.toLowerCase()).toBe("path");
    expect(arc(container)?.getAttribute("opacity")).toBe("0.55");
  });

  it("breaks the arc into dots while it thinks", () => {
    const { container } = render(<AssistantMark state="thinking" />);

    expect(arc(container)?.getAttribute("stroke-dasharray")).toBe("2 12");
  });

  it("inverts on a disc when it has something to say", () => {
    const { container } = render(<AssistantMark state="proposing" />);

    expect(
      container.querySelector('[data-slot="assistant-mark-disc"]')
    ).not.toBeNull();
  });

  it("closes the arc into a ring for an alert, so the shape says it too", () => {
    const { container } = render(<AssistantMark state="alert" />);

    expect(arc(container)?.tagName.toLowerCase()).toBe("circle");
    expect(
      container.querySelector('[data-slot="assistant-mark-disc"]')
    ).toBeNull();
  });

  it("keeps the size it is asked for", () => {
    const { container } = render(<AssistantMark size={32} />);
    const mark = container.querySelector('[data-slot="assistant-mark"]');

    expect(mark?.getAttribute("width")).toBe("32");
    expect(mark?.getAttribute("height")).toBe("32");
  });
});

describe("AssistantCard", () => {
  it("heads what the assistant says with its mark and its name", () => {
    const { container } = render(
      <AssistantCard>
        <AssistantCardLabel state="proposing">Spot · Propuesta</AssistantCardLabel>
        <AssistantCardTitle>Baja a 75 kg esta semana.</AssistantCardTitle>
        <AssistantCardContent>Tres sesiones en 80 kg.</AssistantCardContent>
        <AssistantCardActions>
          <button type="button">Confirmar</button>
        </AssistantCardActions>
      </AssistantCard>
    );
    const label = container.querySelector('[data-slot="assistant-card-label"]');

    expect(label?.textContent).toBe("Spot · Propuesta");
    expect(
      label
        ?.querySelector('[data-slot="assistant-mark"]')
        ?.getAttribute("data-state")
    ).toBe("proposing");
    expect(screen.getByText("Baja a 75 kg esta semana.")).toBeDefined();
    expect(screen.getByRole("button", { name: "Confirmar" })).toBeDefined();
  });

  it("names every part with a slot a product can style from", () => {
    const { container } = render(
      <AssistantCard>
        <AssistantCardLabel>Spot</AssistantCardLabel>
        <AssistantCardTitle>Hoy no ajusto nada.</AssistantCardTitle>
        <AssistantCardContent>No tengo datos de tu sueño.</AssistantCardContent>
        <AssistantCardActions />
      </AssistantCard>
    );

    for (const slot of [
      "assistant-card",
      "assistant-card-label",
      "assistant-card-title",
      "assistant-card-content",
      "assistant-card-actions",
    ]) {
      expect(container.querySelector(`[data-slot="${slot}"]`)).not.toBeNull();
    }
  });
});

describe("AssistantLine", () => {
  it("is one sentence beside the mark, which stays decorative", () => {
    const { container } = render(
      <AssistantLine state="rest">Nada nuevo desde ayer.</AssistantLine>
    );
    const line = container.querySelector('[data-slot="assistant-line"]');

    expect(line?.textContent).toBe("Nada nuevo desde ayer.");
    expect(
      line
        ?.querySelector('[data-slot="assistant-mark"]')
        ?.getAttribute("aria-hidden")
    ).toBe("true");
  });
});
