import { describe, expect, it } from "vitest";
import { experiences, socialLinks } from "../lib/portfolio-content";

describe("Amr portfolio requirements", () => {
  it("places the GDG technical team lead role first", () => {
    expect(experiences[0]).toMatchObject({
      title: "Technical Team Lead",
      organization: "GDG (Google Developer Group)",
      tags: ["Deep Learning", "Computer Vision"],
    });
    expect(experiences.some((item) => item.organization === "Huawei")).toBe(false);
  });
  it("uses Amr’s LinkedIn profile", () => {
    expect(socialLinks.linkedin).toBe("https://www.linkedin.com/in/amr-hytham");
  });
  it("uses Amr’s GitHub profile", () => {
    expect(socialLinks.github).toBe("https://github.com/ProgrammerAmr");
  });
  it("uses Amr’s contact email", () => {
    expect(socialLinks.email).toBe("mailto:amrkerollos@gmail.com");
  });
  it("uses Amr’s phone number", () => {
    expect(socialLinks.phone).toBe("tel:+201069621220");
  });
});
