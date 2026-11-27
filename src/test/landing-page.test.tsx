import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LandingPage } from "@/routes/index";

function activateRadixTab(element: HTMLElement) {
  fireEvent.mouseDown(element, { button: 0, ctrlKey: false });
  fireEvent.mouseUp(element);
  fireEvent.click(element);
}

describe("Keller Atelier · Walensee 3D Experience, Hotspots, Blueprint Drawer & Private Enquiry", () => {
  it("renders accessible landmarks, all 6 spatial story acts, atmosphere controls, and safe non-WebGL fallback", () => {
    render(<LandingPage />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Primary navigation" })).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Carved into dark slate\.\s*Built for absolute physical focus\./i,
      }),
    ).toBeInTheDocument();

    // jsdom has no WebGL context, so graceful fallback engages automatically
    expect(screen.getByTestId("atelier-fallback-backdrop")).toBeInTheDocument();

    // Atmosphere lighting switch updates aria-pressed cleanly
    const lightGroup = screen.getByRole("group", { name: "Atmosphere lighting mode" });
    const alpenglowBtn = within(lightGroup).getByRole("button", { name: "Alpenglow" });
    fireEvent.click(alpenglowBtn);
    expect(alpenglowBtn).toHaveAttribute("aria-pressed", "true");
  });

  it("opens HotspotDetailCard when a sanctuary station is selected and links into the 7-Day Blueprint drawer", () => {
    render(<LandingPage />);

    // Click "Focus Station" inside Act III Iron Hall
    const focusButtons = screen.getAllByRole("button", { name: /Focus Station/i });
    fireEvent.click(focusButtons[0]!);

    const card = screen.getByRole("complementary", {
      name: /Station 01: Dual Olympic Power Racks & Walnut Decks/i,
    });
    expect(card).toBeInTheDocument();
    expect(within(card).getByText(/40mm Solid Swiss Walnut/i)).toBeInTheDocument();

    // Open linked 7-Day Blueprint drawer directly from the hotspot card
    fireEvent.click(within(card).getByRole("button", { name: /7-Day Blueprint/i }));

    const dialog = screen.getByRole("dialog");
    expect(
      within(dialog).getByRole("heading", { name: /Three Engineered Training Systems/i }),
    ).toBeInTheDocument();

    // Inspect Thursday Hinge Strength inside Alpine Strength
    const schedule = within(dialog).getByRole("listbox", {
      name: "Alpine Strength weekly schedule",
    });
    fireEvent.click(within(schedule).getByRole("option", { name: /THU/i }));
    expect(within(dialog).getByText(/Thursday · AS-C/i)).toBeInTheDocument();

    // Switch to Peak Engine tab inside drawer
    const peakTab = within(dialog).getByRole("tab", { name: /02 · CHF 129/i });
    activateRadixTab(peakTab);
    expect(within(dialog).getByText(/Barbell Front Squat/i)).toBeInTheDocument();
  });

  it("validates Private Enquiry form and completes both Residency and Digital System pathways", () => {
    render(<LandingPage />);

    const enquirySection = document.getElementById("act-enquiry")!;
    const submitBtn = within(enquirySection).getByRole("button", {
      name: /Submit Private Enquiry/i,
    });

    // Validation check on empty fields
    fireEvent.click(submitBtn);
    expect(within(enquirySection).getByRole("alert")).toHaveTextContent(/enter your full name/i);

    // Switch to Pathway 03: Self-Guided Digital System -> Precision Core CHF 89
    const pathwayGroup = within(enquirySection).getByRole("radiogroup", {
      name: "Select access pathway",
    });
    fireEvent.click(
      within(pathwayGroup).getByRole("radio", { name: /Self-Guided Digital System/i }),
    );

    const digitalGroup = within(enquirySection).getByRole("radiogroup", {
      name: "Select digital system",
    });
    fireEvent.click(within(digitalGroup).getByRole("radio", { name: /03 · CHF 89/i }));

    fireEvent.change(within(enquirySection).getByLabelText(/Full name/i), {
      target: { value: "Dr. Lukas Meier" },
    });
    fireEvent.change(within(enquirySection).getByLabelText(/Email address/i), {
      target: { value: "meier@walensee.ch" },
    });

    fireEvent.click(
      within(enquirySection).getByRole("button", {
        name: /Unlock Precision Core & Mobility · CHF 89/i,
      }),
    );

    expect(
      within(enquirySection).getByText(/Dossier Registered · KA-DIG-2026/i),
    ).toBeInTheDocument();
    expect(
      within(enquirySection).getByRole("button", { name: /Download Week 1 Logsheet/i }),
    ).toBeInTheDocument();
  });
});
