import { render, screen } from "@testing-library/react";
import { Layout } from "./Layout";

describe("Layout", () => {
  it("renders header, main content, and footer", () => {
    render(
      <Layout>
        <div>Test content</div>
      </Layout>,
    );

    expect(screen.getByRole("banner")).toBeInTheDocument(); // header
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument(); // footer
    expect(screen.getByText("Test content")).toBeInTheDocument();
  });

  it("renders logo and subtitle correctly", () => {
    render(
      <Layout>
        <div>Content</div>
      </Layout>,
    );

    expect(screen.getByText("✂️ URL Shortener")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Creates short URLs from long ones and generates an alias.",
      ),
    ).toBeInTheDocument();
  });
});
