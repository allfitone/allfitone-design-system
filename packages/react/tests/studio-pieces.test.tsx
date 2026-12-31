import { cleanup, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "jest-axe"
import { afterEach, describe, expect, it, vi } from "vitest"

import { IconTile } from "../src/components/icon-tile.js"
import { MiniBars } from "../src/components/mini-bars.js"
import { NavTabs, NavTabsLink } from "../src/components/nav-tabs.js"
import { PersonChip, PersonChipMore } from "../src/components/person-chip.js"
import { Quote } from "../src/components/quote.js"
import { TextLink, TextLinkButton } from "../src/components/text-link.js"

afterEach(cleanup)

describe("TextLink", () => {
  it("is a link, and a button when it acts", async () => {
    const onClick = vi.fn()
    const { container } = render(
      <p>
        <TextLink href="/terms">Terms</TextLink>
        <TextLinkButton tone="inherit" onClick={onClick}>
          Monday 4
        </TextLinkButton>
      </p>
    )

    expect(screen.getByRole("link", { name: "Terms" })).toHaveAttribute("href", "/terms")
    const day = screen.getByRole("button", { name: "Monday 4" })
    await userEvent.click(day)
    expect(onClick).toHaveBeenCalledOnce()
    expect(day).toHaveAttribute("data-slot", "text-link")
    expect(day).toHaveAttribute("type", "button")
    expect(await axe(container)).toHaveNoViolations()
  })

  it("takes the ink and weight of its text only when asked to", () => {
    render(
      <>
        <TextLink href="/a">Accent</TextLink>
        <TextLink href="/b" tone="inherit">
          Inherit
        </TextLink>
      </>
    )

    expect(screen.getByRole("link", { name: "Accent" })).toHaveClass("font-semibold")
    const inherit = screen.getByRole("link", { name: "Inherit" })
    expect(inherit).toHaveClass("text-inherit", "[font-weight:inherit]")
    expect(inherit).not.toHaveClass("font-semibold")
  })

  it("takes the 44 px target only on a line of its own", () => {
    render(
      <>
        <TextLink href="/a">Inside</TextLink>
        <TextLink href="/b" standalone>
          Alone
        </TextLink>
      </>
    )

    expect(screen.getByRole("link", { name: "Inside" })).not.toHaveClass("min-h-11")
    expect(screen.getByRole("link", { name: "Alone" })).toHaveClass("min-h-11")
  })
})

describe("TextLink over a card", () => {
  it("marks the link that covers its card, and is read as the title alone", () => {
    render(
      <>
        <TextLink href="/a" cover>
          Lower body strength
        </TextLink>
        <TextLink href="/b">Plain</TextLink>
      </>
    )

    expect(screen.getByRole("link", { name: "Lower body strength" })).toHaveAttribute("data-cover")
    expect(screen.getByRole("link", { name: "Plain" })).not.toHaveAttribute("data-cover")
  })
})

describe("NavTabs", () => {
  it("is a named landmark of links that says which page is open", async () => {
    const { container } = render(
      <NavTabs aria-label="Pages of this client">
        <NavTabsLink href="/card">Card</NavTabsLink>
        <NavTabsLink render={<span />} aria-current="page">
          Sessions
        </NavTabsLink>
      </NavTabs>
    )

    const strip = screen.getByRole("navigation", { name: "Pages of this client" })
    expect(within(strip).getByRole("link", { name: "Card" })).not.toHaveAttribute("aria-current")
    expect(within(strip).getByText("Sessions")).toHaveAttribute("aria-current", "page")
    expect(within(strip).queryByRole("tab")).toBeNull()
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe("PersonChip", () => {
  it("reads as the name and the reason, without the initials", async () => {
    const { container } = render(
      <ul>
        <li>
          <PersonChip
            name="Ana Álvarez"
            initials="AÁ"
            detail="since 11 Nov"
            render={<a href="/clients/ana" />}
          />
        </li>
        <li>
          <PersonChipMore render={<a href="/clients" />}>and 7 more</PersonChipMore>
        </li>
      </ul>
    )

    expect(screen.getByRole("link", { name: /^Ana Álvarez\s*·?\s*since 11 Nov$/ })).toHaveAttribute(
      "href",
      "/clients/ana"
    )
    expect(screen.getByRole("link", { name: "and 7 more" })).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })

  it("is plain text with no avatar for a contact that is not a person yet", () => {
    const { container } = render(<PersonChip name="a***@example.com" />)

    expect(screen.queryByRole("link")).toBeNull()
    expect(container.querySelector('[data-slot="avatar"]')).toBeNull()
    expect(container.querySelector('[data-slot="person-chip-detail"]')).toBeNull()
  })
})

describe("MiniBars", () => {
  const heights = (container: HTMLElement) =>
    [...container.querySelectorAll<HTMLElement>('[data-slot="mini-bars-bar"]')].map(
      (bar) => bar.style.height
    )

  it("draws against the largest value, and says nothing to assistive technology", () => {
    const { container } = render(<MiniBars values={[5, 10, 20]} />)

    expect(heights(container)).toEqual(["25%", "50%", "100%"])
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true")
  })

  it("keeps a floor, a ceiling and a mark for what is missing", () => {
    const { container } = render(<MiniBars values={[null, 0, 140]} max={100} />)

    expect(heights(container)).toEqual(["10%", "10%", "100%"])
    const bars = container.querySelectorAll('[data-slot="mini-bars-bar"]')
    expect(bars[0]).toHaveAttribute("data-missing")
    expect(bars[1]).not.toHaveAttribute("data-missing")
  })

  it("draws a flat series of nothing without dividing by zero", () => {
    const { container } = render(<MiniBars values={[0, null]} />)
    expect(heights(container)).toEqual(["10%", "10%"])
  })

  it("renders nothing without values", () => {
    const { container } = render(<MiniBars values={[]} />)
    expect(container).toBeEmptyDOMElement()
  })
})

describe("IconTile and Quote", () => {
  it("hides the tile and keeps the quote as a quotation", async () => {
    const { container } = render(
      <>
        <IconTile tone="warning">
          <svg />
        </IconTile>
        <Quote>
          <p>What your client will read.</p>
        </Quote>
      </>
    )

    const tile = container.querySelector('[data-slot="icon-tile"]')
    expect(tile).toHaveAttribute("aria-hidden", "true")
    expect(tile).toHaveAttribute("data-tone", "warning")
    expect(container.querySelector("blockquote")).toHaveTextContent("What your client will read.")
    expect(await axe(container)).toHaveNoViolations()
  })
})
