import { cleanup, render, screen } from "@testing-library/react"
import { axe } from "jest-axe"
import { afterEach, describe, expect, it } from "vitest"

import { GoogleGlyph } from "../src/third-party.js"

afterEach(cleanup)

describe("GoogleGlyph", () => {
  it("stays out of the accessibility tree inside a button that names the action", async () => {
    const { container } = render(
      <button type="button">
        <GoogleGlyph decorative />
        Continue with Google
      </button>
    )

    const svg = container.querySelector("svg")
    expect(svg).toHaveAttribute("aria-hidden", "true")
    expect(svg).toHaveAttribute("focusable", "false")
    expect(screen.getByRole("button", { name: "Continue with Google" })).toBeVisible()
    expect(await axe(container)).toHaveNoViolations()
  })

  it("is a named image when given a title", async () => {
    const { container } = render(<GoogleGlyph title="Google" />)

    expect(screen.getByRole("img", { name: "Google" })).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })

  it("keeps Google's 20 px box at the size Google's web button uses", () => {
    const { container } = render(<GoogleGlyph decorative />)

    const svg = container.querySelector("svg")
    expect(svg).toHaveAttribute("viewBox", "10 10 20 20")
    expect(svg).toHaveAttribute("width", "20")
    expect(svg).toHaveAttribute("height", "20")
  })

  it("gives every instance its own definitions, so two buttons never share a mask", () => {
    const { container } = render(
      <>
        <GoogleGlyph decorative />
        <GoogleGlyph decorative />
      </>
    )

    const ids = [...container.querySelectorAll("[id]")].map((node) => node.id)
    expect(ids.length).toBeGreaterThan(0)
    expect(new Set(ids).size).toBe(ids.length)
    for (const node of container.querySelectorAll("[mask], [filter], [clip-path]")) {
      const reference = (node.getAttribute("mask") ?? node.getAttribute("filter") ?? node.getAttribute("clip-path") ?? "").match(/url\(#(.+)\)/)?.[1]
      expect(reference && ids.includes(reference)).toBe(true)
    }
  })

  it("draws Google's own colours and accepts none of its own", () => {
    const { container } = render(<GoogleGlyph decorative />)

    const fills = [...container.querySelectorAll("ellipse")].map((node) => node.getAttribute("fill"))
    expect(new Set(fills)).toEqual(new Set(["#3186FF", "#FF4641", "#FF5B8B"]))
  })
})
