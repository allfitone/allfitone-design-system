import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "jest-axe"
import { afterEach, describe, expect, it, vi } from "vitest"

import {
  ChoiceCard,
  ChoiceCardDescription,
  ChoiceCardGo,
  ChoiceCardTitle,
} from "../src/components/choice-card.js"
import {
  SetupScene,
  SetupSceneActions,
  SetupSceneAsk,
  SetupSceneBody,
  SetupSceneEcho,
  SetupSceneFrame,
  SetupSceneLead,
  SetupSceneMessage,
  SetupSceneStep,
  SetupSceneSubmit,
  SetupSceneTitle,
  SetupSceneTop,
  SetupSceneWindow,
} from "../src/components/setup-scene.js"
import { SetupProgress, SetupProgressStep } from "../src/components/setup-shell.js"
import {
  SpotlightCard,
  SpotlightCardCopy,
  SpotlightCardMedia,
  SpotlightCardTitle,
} from "../src/components/spotlight-card.js"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe("SetupScene", () => {
  it("lays the questions beside the product's window, dark on either theme", async () => {
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault())
    const { container } = render(
      <SetupScene view="close" grain="/grain.png">
        <SetupSceneTop>Allfit Studio</SetupSceneTop>
        <SetupSceneAsk>
          <SetupProgress variant="plain" aria-label="Steps">
            <SetupProgressStep status="complete" index={1} label="Work" />
            <SetupProgressStep status="current" index={2} label="Name" />
          </SetupProgress>
          <SetupSceneStep>
            <form onSubmit={onSubmit}>
              <SetupSceneTitle>What is your space called?</SetupSceneTitle>
              <SetupSceneLead>Your clients read it first.</SetupSceneLead>
              <SetupSceneBody>Fields</SetupSceneBody>
              <SetupSceneActions>
                <SetupSceneSubmit>Continue</SetupSceneSubmit>
              </SetupSceneActions>
            </form>
          </SetupSceneStep>
        </SetupSceneAsk>
        <SetupSceneWindow address="studio.allfit.one" pan={[-250, -216]}>
          <SetupSceneFrame title="Your Studio" />
        </SetupSceneWindow>
        <SetupSceneMessage>An email</SetupSceneMessage>
      </SetupScene>
    )

    const scene = container.querySelector('[data-slot="setup-scene"]')
    expect(scene).toHaveAttribute("data-view", "close")
    expect(scene).toHaveAttribute("data-afo-theme", "dark")
    expect(screen.getByRole("main")).toContainElement(
      screen.getByRole("heading", { level: 1, name: "What is your space called?" })
    )
    expect(screen.getByTitle("Your Studio").parentElement).toHaveStyle({
      "--afo-setup-pan-x": "-250px",
      "--afo-setup-pan-y": "-216px",
    })
    await userEvent.click(screen.getByRole("button", { name: "Continue" }))
    expect(onSubmit).toHaveBeenCalledOnce()
    // An empty frame has no document for axe to enter.
    expect(await axe(container, { iframes: false })).toHaveNoViolations()
  })

  it("names every step to assistive technology and draws only the current one", () => {
    render(
      <SetupProgress variant="plain" aria-label="Steps">
        <SetupProgressStep status="complete" index={1} label="Work" />
        <SetupProgressStep status="current" index={2} label="Name" />
        <SetupProgressStep status="pending" index={3} label="You" />
      </SetupProgress>
    )

    expect(screen.getByRole("list", { name: "Steps" })).toHaveAttribute("data-variant", "plain")
    expect(screen.getByText("Work")).toHaveClass("group-data-[variant=plain]/progress:sr-only")
    expect(screen.getByText("Name")).not.toHaveClass(
      "group-data-[variant=plain]/progress:sr-only"
    )
  })

  it("lights the words where the product shows them, and only whole texts", () => {
    const set = vi.fn()
    vi.stubGlobal(
      "Highlight",
      class {
        ranges: Range[]
        constructor(...ranges: Range[]) {
          this.ranges = ranges
        }
      }
    )
    vi.stubGlobal("CSS", { highlights: { set, delete: vi.fn() } })
    render(
      <SetupSceneEcho words="Fuerza Norte">
        <strong>Fuerza Norte</strong>
        <p>Everything Fuerza Norte runs</p>
        <dd> Fuerza Norte </dd>
      </SetupSceneEcho>
    )

    const [name, highlight] = set.mock.calls.at(-1) as [string, { ranges: Range[] }]
    expect(name).toBe("afo-setup-echo")
    expect(highlight.ranges.map(String)).toEqual(["Fuerza Norte", " Fuerza Norte "])
  })

  it("shows its content unlit where the browser cannot highlight", () => {
    render(<SetupSceneEcho words="Fuerza Norte">Fuerza Norte</SetupSceneEcho>)

    expect(screen.getByText("Fuerza Norte")).toBeInTheDocument()
  })
})

describe("ChoiceCard display", () => {
  it("is one button whose arrow says nothing, and marks the active one", async () => {
    const { container } = render(
      <ChoiceCard variant="display" active>
        <ChoiceCardTitle>On my own</ChoiceCardTitle>
        <ChoiceCardDescription>You train your own clients.</ChoiceCardDescription>
        <ChoiceCardGo />
      </ChoiceCard>
    )

    const choice = screen.getByRole("button", { name: /On my own/ })
    expect(choice).toHaveAttribute("data-variant", "display")
    expect(choice).toHaveAttribute("data-active")
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe("SpotlightCard", () => {
  it("says the one thing to do; its picture is decoration", async () => {
    const { container } = render(
      <SpotlightCard aria-labelledby="first">
        <SpotlightCardCopy>
          <SpotlightCardTitle id="first">Build a session.</SpotlightCardTitle>
        </SpotlightCardCopy>
        <SpotlightCardMedia src="/plan.webp" />
      </SpotlightCard>
    )

    expect(screen.getByRole("region", { name: "Build a session." })).toHaveAttribute(
      "data-afo-theme",
      "dark"
    )
    expect(screen.queryByRole("img")).not.toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })
})
