import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LandingPage } from "@/routes/index";
import { emitIntersectionState } from "@/test/setup";

function activateRadixTab(element: HTMLElement) {
  fireEvent.mouseDown(element, { button: 0, ctrlKey: false });
  fireEvent.mouseUp(element);
  fireEvent.click(element);
}

describe("LandingPage & CheckoutSheet interactions", () => {
  it("renders accessible landmarks, heading hierarchy, and default Alpine Strength preview", () => {
    render(<LandingPage />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Engineered Strength Programs\. Zero Guesswork\./i,
      }),
    ).toBeInTheDocument();

    const alpineCard = screen.getByRole("article", { name: "Alpine Strength" });
    expect(within(alpineCard).getByText("Previewing")).toBeInTheDocument();
    expect(within(alpineCard).getByRole("link", { name: "Preview Week" })).toHaveAttribute(
      "aria-current",
      "true",
    );
  });

  it("synchronizes program selection between Program cards and Sample Week tabs", () => {
    render(<LandingPage />);

    const peakCard = screen.getByRole("article", { name: "Peak Engine" });
    fireEvent.click(within(peakCard).getByRole("link", { name: "Preview Week" }));

    expect(within(peakCard).getByText("Previewing")).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /02 Peak Engine/i })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByText("Strength + Threshold")).toBeInTheDocument();

    const coreTab = screen.getByRole("tab", { name: /03 Precision Core & Mobility/i });
    activateRadixTab(coreTab);

    const coreCard = screen.getByRole("article", { name: "Precision Core & Mobility" });
    expect(within(coreCard).getByText("Previewing")).toBeInTheDocument();
    expect(screen.getByText("Spine & Hips")).toBeInTheDocument();
  });

  it("opens CheckoutSheet WITH program radio selector from generic CTA and switches pricing", () => {
    render(<LandingPage />);

    const headerBanner = screen.getByRole("banner");
    fireEvent.click(within(headerBanner).getByRole("button", { name: "Get Your Program" }));

    const dialog = screen.getByRole("dialog");
    const radioGroup = within(dialog).getByRole("radiogroup", { name: "Select program" });
    expect(radioGroup).toBeInTheDocument();
    expect(within(dialog).getByText("CHF 149")).toBeInTheDocument();

    fireEvent.click(within(radioGroup).getByRole("radio", { name: /03.*Precision Core/i }));
    expect(within(dialog).getByText("CHF 89")).toBeInTheDocument();

    // Complete order confirmation flow and verify reset on close
    fireEvent.click(within(dialog).getByRole("button", { name: "Proceed to Checkout" }));
    expect(
      within(dialog).getByRole("heading", { name: /Order Confirmed — Instant Access Ready/i }),
    ).toBeInTheDocument();
    expect(within(dialog).getByText("Order 03-6W")).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: /Open Training App/i })).toBeInTheDocument();
    expect(
      within(dialog).getByRole("button", { name: /Download PDF Logbook/i }),
    ).toBeInTheDocument();

    // Close via bottom Close button and reopen to verify confirmation state reset
    const closeButtons = within(dialog).getAllByRole("button", { name: "Close" });
    fireEvent.click(closeButtons.at(-1)!);

    fireEvent.click(within(headerBanner).getByRole("button", { name: "Get Your Program" }));
    const reopenedDialog = screen.getByRole("dialog");
    expect(
      within(reopenedDialog).getByRole("button", { name: "Proceed to Checkout" }),
    ).toBeInTheDocument();
  });

  it("opens CheckoutSheet WITHOUT program radio selector when triggered from a specific program card", () => {
    render(<LandingPage />);

    fireEvent.click(screen.getByRole("button", { name: "Get Your Program — Peak Engine" }));

    const dialog = screen.getByRole("dialog");
    expect(within(dialog).queryByRole("radiogroup")).not.toBeInTheDocument();
    expect(within(dialog).getByRole("heading", { name: "Peak Engine" })).toBeInTheDocument();
    expect(within(dialog).getByText("CHF 129")).toBeInTheDocument();
  });

  it("toggles mobile sticky CTA visibility based on section intersections and drawer state", () => {
    render(<LandingPage />);

    const stickyBar = screen.getByTestId("mobile-sticky-cta");
    expect(stickyBar).toHaveAttribute("aria-hidden", "true");

    // Simulate scrolling past Hero & Programs into Coach / Proof / Logistics sections
    act(() => {
      emitIntersectionState(() => false);
    });
    expect(stickyBar).toHaveAttribute("aria-hidden", "false");

    // Opening checkout hides the sticky bar
    fireEvent.click(within(stickyBar).getByRole("button", { name: "Get Your Program" }));
    expect(stickyBar).toHaveAttribute("aria-hidden", "true");

    // Closing checkout restores sticky bar while still mid-page
    const dialog = screen.getByRole("dialog");
    fireEvent.click(within(dialog).getAllByRole("button", { name: "Close" }).at(0)!);
    expect(stickyBar).toHaveAttribute("aria-hidden", "false");

    // Scrolling into Final CTA hides sticky bar again
    act(() => {
      emitIntersectionState((el) => el.getAttribute("aria-labelledby") === "final-cta-heading");
    });
    expect(stickyBar).toHaveAttribute("aria-hidden", "true");
  });
});
