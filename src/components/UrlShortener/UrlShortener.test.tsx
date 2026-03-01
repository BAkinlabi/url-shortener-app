import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { UrlShortener } from "./UrlShortener";

describe("UrlShortener", () => {
  const mockOnShorten = jest.fn();

  beforeEach(() => {
    mockOnShorten.mockClear();
  });

  it("renders form elements correctly", () => {
    render(<UrlShortener onShorten={mockOnShorten} loading={false} />);

    expect(
      screen.getByRole("heading", { name: /shorten url/i }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/full url/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/custom alias/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /shorten url/i }),
    ).toBeInTheDocument();
  });

  it("validates required URL field", async () => {
    const user = userEvent.setup();
    render(<UrlShortener onShorten={mockOnShorten} loading={false} />);

    const submitButton = screen.getByRole("button", { name: /shorten url/i });
    await user.click(submitButton);

    expect(screen.getByText("URL is required")).toBeInTheDocument();
    expect(mockOnShorten).not.toHaveBeenCalled();
  });

  it("validates URL format", async () => {
    const user = userEvent.setup();
    render(<UrlShortener onShorten={mockOnShorten} loading={false} />);

    const urlInput = screen.getByLabelText(/full url/i);
    await user.type(urlInput, "invalid-url");

    const submitButton = screen.getByRole("button", { name: /shorten url/i });
    await user.click(submitButton);

    expect(screen.getByText("Please enter a valid URL")).toBeInTheDocument();
    expect(mockOnShorten).not.toHaveBeenCalled();
  });

  it("validates custom alias format", async () => {
    const user = userEvent.setup();
    render(<UrlShortener onShorten={mockOnShorten} loading={false} />);

    const urlInput = screen.getByLabelText(/full url/i);
    const aliasInput = screen.getByLabelText(/custom alias/i);

    await user.type(urlInput, "https://example.com");
    await user.type(aliasInput, "ab"); // Too short

    const submitButton = screen.getByRole("button", { name: /shorten url/i });
    await user.click(submitButton);

    expect(
      screen.getByText(/alias must be 3-50 characters long/i),
    ).toBeInTheDocument();
    expect(mockOnShorten).not.toHaveBeenCalled();
  });

  it("submits form with valid data", async () => {
    const user = userEvent.setup();
    mockOnShorten.mockResolvedValue("http://short.url/abc123");

    render(<UrlShortener onShorten={mockOnShorten} loading={false} />);

    const urlInput = screen.getByLabelText(/full url/i);
    const aliasInput = screen.getByLabelText(/custom alias/i);

    await user.type(urlInput, "https://example.com");
    await user.type(aliasInput, "my-alias");

    const submitButton = screen.getByRole("button", { name: /shorten url/i });
    await user.click(submitButton);

    expect(mockOnShorten).toHaveBeenCalledWith(
      "https://example.com",
      "my-alias",
    );
  });

  it("shows result when URL is shortened successfully", async () => {
    const user = userEvent.setup();
    mockOnShorten.mockResolvedValue("http://short.url/abc123");

    render(<UrlShortener onShorten={mockOnShorten} loading={false} />);

    const urlInput = screen.getByLabelText(/full url/i);
    await user.type(urlInput, "https://example.com");

    const submitButton = screen.getByRole("button", { name: /shorten url/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("Shortened URL:")).toBeInTheDocument();
      expect(
        screen.getByDisplayValue("http://short.url/abc123"),
      ).toBeInTheDocument();
    });
  });

  it("disables form when loading", () => {
    render(<UrlShortener onShorten={mockOnShorten} loading={true} />);

    const urlInput = screen.getByLabelText(/full url/i);
    const aliasInput = screen.getByLabelText(/custom alias/i);
    const submitButton = screen.getByRole("button", { name: /shortening/i });

    expect(urlInput).toBeDisabled();
    expect(aliasInput).toBeDisabled();
    expect(submitButton).toBeDisabled();
  });
});
