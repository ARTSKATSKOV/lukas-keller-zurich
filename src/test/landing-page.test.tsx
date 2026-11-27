import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LandingPage } from "@/routes/index";
import { emitIntersectionState } from "@/test/setup";

function activateRadixTab(element: HTMLElement) {
  fireEvent.mouseDown(element, { button: 0, ctrlKey: false });
  fireEvent.mouseUp(element);
  fireEvent.click(element);
}

describe("LandingPage, Weekly Blueprint Inspector, Preview Dialog & CheckoutSheet", () => {
  it("renders accessible landmarks, upfront CHF pricing on every card, and default Alpine Strength preview", () => {
    render(<LandingPage />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Primary navigation" })).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Engineered Strength Programs\.\s*Zero Guesswork\./i,
      }),
    ).toBeInTheDocument();

    const alpineCard = screen.getByRole("article", { name: "Alpine Strength" });
    const peakCard = screen.getByRole("article", { name: "Peak Engine" });
    const coreCard = screen.getByRole("article", { name: "Precision Core & Mobility" });

    expect(within(alpineCard).getAllByText(/CHF 149/i).length).toBeGreaterThan(0);
    expect(within(peakCard).getAllByText(/CHF 129/i).length).toBeGreaterThan(0);
    expect(within(coreCard).getAllByText(/CHF 89/i).length).toBeGreaterThan(0);
    expect(within(alpineCard).getByText("Previewing")).toBeInTheDocument();
  });

  it("filters programs by goal and synchronizes Weekly Blueprint master-detail day inspector", () => {
    render(<LandingPage />);

    // Filter by Minimal Gear & Joint Health -> selects Precision Core & Mobility
    const filterGroup = screen.getByRole("group", { name: "Filter programs by goal" });
    fireEvent.click(
      within(filterGroup).getByRole("button", { name: "Minimal Gear & Joint Health" }),
    );

    const coreCard = screen.getByRole("article", { name: "Precision Core & Mobility" });
    expect(within(coreCard).getByText("Previewing")).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /03.*Precision Core & Mobility/i })).toHaveAttribute(
      "aria-selected",
      "true",
    );

    // Switch back to Alpine Strength tab and inspect Thursday (AS-C Hinge Strength)
    const alpineTab = screen.getByRole("tab", { name: /01.*Alpine Strength/i });
    activateRadixTab(alpineTab);

    const scheduleList = screen.getByRole("listbox", { name: "Alpine Strength weekly schedule" });
    const thuOption = within(scheduleList).getByRole("option", { name: /THU.*Hinge Strength/i });
    fireEvent.click(thuOption);

    expect(thuOption).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText(/Thursday · Session AS-C/i)).toBeInTheDocument();
    expect(screen.getByText("Trap Bar or Conventional Deadlift")).toBeInTheDocument();
  });

  it("opens Interactive Deliverable Preview dialog and allows interactive set check-off", () => {
    render(<LandingPage />);

    fireEvent.click(screen.getByRole("button", { name: /Preview App & Logsheet/i }));

    const dialog = screen.getByRole("dialog");
    expect(
      within(dialog).getByRole("heading", { name: /Inside Alpine Strength/i }),
    ).toBeInTheDocument();

    const setButtons = within(dialog).getAllByRole("button", { name: /Set 3/i });
    const firstSet3 = setButtons[0]!;
    expect(firstSet3).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(firstSet3);
    expect(firstSet3).toHaveAttribute("aria-pressed", "true");
  });

  it("validates buyer email, supports TWINT/Card/Apple Pay selection, and completes checkout flow", () => {
    render(<LandingPage />);

    const headerBanner = screen.getByRole("banner");
    fireEvent.click(within(headerBanner).getByRole("button", { name: "Get Your Program" }));

    const dialog = screen.getByRole("dialog");
    const radioGroup = within(dialog).getByRole("radiogroup", { name: "Select program" });
    expect(radioGroup).toBeInTheDocument();
    expect(within(dialog).getByText("CHF 149")).toBeInTheDocument();

    // Switch to Precision Core inside checkout
    fireEvent.click(within(radioGroup).getByRole("radio", { name: /03 · CHF 89/i }));
    expect(within(dialog).getByText("CHF 89")).toBeInTheDocument();

    // Validate malformed email
    const emailInput = within(dialog).getByLabelText(/Delivery email/i);
    fireEvent.change(emailInput, { target: { value: "invalid-email" } });
    fireEvent.click(within(dialog).getByRole("button", { name: "Proceed to Checkout" }));
    expect(within(dialog).getByRole("alert")).toHaveTextContent(/valid email address/i);

    // Fix email, select Card payment, and submit
    fireEvent.change(emailInput, { target: { value: "martin@zurich.ch" } });
    const payGroup = within(dialog).getByRole("radiogroup", { name: "Payment method" });
    fireEvent.click(within(payGroup).getByRole("radio", { name: /^Card/i }));
    fireEvent.click(within(dialog).getByRole("button", { name: "Proceed to Checkout" }));

    expect(
      within(dialog).getByRole("heading", { name: /Order Confirmed — Instant Access Ready/i }),
    ).toBeInTheDocument();
    expect(within(dialog).getByText(/Paid via Card/i)).toBeInTheDocument();
    expect(within(dialog).getByText(/martin@zurich\.ch/i)).toBeInTheDocument();

    // Close and reopen to verify confirmation state resets
    const closeButtons = within(dialog).getAllByRole("button", { name: "Close" });
    fireEvent.click(closeButtons.at(-1)!);

    fireEvent.click(within(headerBanner).getByRole("button", { name: "Get Your Program" }));
    expect(
      within(screen.getByRole("dialog")).getByRole("button", { name: "Proceed to Checkout" }),
    ).toBeInTheDocument();
  });

  it("opens CheckoutSheet pre-selected from a program card with option to switch program", () => {
    render(<LandingPage />);

    fireEvent.click(screen.getByRole("button", { name: "Get Your Program — Peak Engine" }));

    const dialog = screen.getByRole("dialog");
    expect(
      within(dialog).queryByRole("radiogroup", { name: "Select program" }),
    ).not.toBeInTheDocument();
    expect(within(dialog).getByRole("heading", { name: "Peak Engine" })).toBeInTheDocument();
    expect(within(dialog).getByText("CHF 129")).toBeInTheDocument();

    // User can still expand selector via "Switch program"
    fireEvent.click(within(dialog).getByRole("button", { name: "Switch program" }));
    expect(within(dialog).getByRole("radiogroup", { name: "Select program" })).toBeInTheDocument();
  });

  it("toggles mobile sticky CTA visibility based on section intersections and modal/drawer state", () => {
    render(<LandingPage />);

    const stickyBar = screen.getByTestId("mobile-sticky-cta");
    expect(stickyBar).toHaveAttribute("aria-hidden", "true");

    act(() => {
      emitIntersectionState(() => false);
    });
    expect(stickyBar).toHaveAttribute("aria-hidden", "false");

    fireEvent.click(within(stickyBar).getByRole("button", { name: "Get Your Program" }));
    expect(stickyBar).toHaveAttribute("aria-hidden", "true");
  });
});
