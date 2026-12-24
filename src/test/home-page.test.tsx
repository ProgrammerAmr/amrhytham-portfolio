import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  hero,
  mainAction,
  selectedWork,
  servicesSection,
  triagedMessages,
} from "@/lib/home-content";
import { Route } from "@/routes/index";

const HomePage = Route.options.component!;

describe("home page", () => {
  it("leads with the headline and the main action", () => {
    render(<HomePage />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(hero.headline);
    const actions = screen.getAllByRole("link", { name: mainAction.label });
    for (const action of actions) expect(action).toHaveAttribute("href", "#contact");
    expect(document.querySelector("#contact")).not.toBeNull();
  });

  it("lists the sorted messages with urgent ones first, in words a client knows", () => {
    render(<HomePage />);

    const heading = screen.getByRole("heading", { name: "The same messages, sorted" });
    const rows = within(heading.closest("section")!).getAllByRole("listitem");
    const statuses = ["Urgent", "Needs a person", "Ready to forward"];
    const order = rows.map((row) =>
      statuses.findIndex((status) => within(row).queryByText(status) !== null),
    );

    expect(rows).toHaveLength(triagedMessages.length);
    expect(order).not.toContain(-1);
    expect(order).toEqual([...order].sort());
  });

  it("shows the work with its test conditions and links only the triage project", () => {
    render(<HomePage />);

    const work = within(screen.getByRole("region", { name: "Selected work" }));
    const { triage, counter } = selectedWork;

    expect(work.getByText(triage.result)).toBeInTheDocument();
    expect(work.getByText(triage.conditions)).toBeInTheDocument();
    expect(work.getByText(counter.result)).toBeInTheDocument();
    expect(work.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      triage.link.href,
      mainAction.href,
    ]);
  });

  it("offers two services, each with its limits, and leads other ideas to contact", () => {
    render(<HomePage />);

    const section = within(screen.getByRole("region", { name: "What I can build for you" }));

    expect(section.getAllByRole("article")).toHaveLength(2);
    for (const service of servicesSection.services) {
      expect(section.getByText(service.notIncluded)).toBeInTheDocument();
    }
    expect(section.getByRole("link", { name: "Tell me about it" })).toHaveAttribute(
      "href",
      "#contact",
    );
  });

  it("has a target on the page for every link inside it", () => {
    render(<HomePage />);

    const links = document.querySelectorAll('a[href^="#"]');

    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(document.querySelector(link.getAttribute("href")!)).not.toBeNull();
    }
  });

  it("closes the menu with Escape and returns focus to its button", () => {
    render(<HomePage />);
    const button = screen.getByRole("button", { name: "Menu" });

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(document, { key: "Escape" });

    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(button).toHaveFocus();
  });
});
