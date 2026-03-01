import { render, screen, fireEvent } from "@testing-library/react";
import { UrlList } from "./UrlList";
import { ShortenedUrl } from "@/types/ShortenedUrl";

// Mock window.confirm
global.confirm = jest.fn();

// Mock navigator.clipboard
Object.assign(navigator, {
  clipboard: {
    writeText: jest.fn(),
  },
});

describe("UrlList", () => {
  const mockUrls: ShortenedUrl[] = [
    {
      alias: "test-alias",
      fullUrl: "https://example.com/very/long/url",
      shortUrl: "http://short.url/test-alias",
    },
    {
      alias: "another-alias",
      fullUrl: "https://another-example.com",
      shortUrl: "http://short.url/another-alias",
    },
  ];

  const mockOnDelete = jest.fn();

  beforeEach(() => {
    mockOnDelete.mockClear();
    (global.confirm as jest.Mock).mockClear();
    (navigator.clipboard.writeText as jest.Mock).mockClear();
  });

  it("renders loading state when loading and no URLs", () => {
    render(<UrlList urls={[]} onDelete={mockOnDelete} loading={true} />);

    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("renders empty state when no URLs", () => {
    render(<UrlList urls={[]} onDelete={mockOnDelete} loading={false} />);

    expect(screen.getByText(/no shortened urls yet/i)).toBeInTheDocument();
  });

  it("renders URL cards correctly", () => {
    render(<UrlList urls={mockUrls} onDelete={mockOnDelete} loading={false} />);

    expect(
      screen.getByDisplayValue("http://short.url/test-alias"),
    ).toBeInTheDocument();
    expect(
      screen.getByDisplayValue("http://short.url/another-alias"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("https://example.com/very/long/url"),
    ).toBeInTheDocument();
    expect(screen.getByText("test-alias")).toBeInTheDocument();
  });

  it("calls onDelete when delete button is clicked and confirmed", async () => {
    (global.confirm as jest.Mock).mockReturnValue(true);
    mockOnDelete.mockResolvedValue(true);

    render(<UrlList urls={mockUrls} onDelete={mockOnDelete} loading={false} />);

    const deleteButtons = screen.getAllByText("Delete");
    fireEvent.click(deleteButtons[0]);

    expect(global.confirm).toHaveBeenCalledWith(
      "Are you sure you want to delete the shortened URL for https://example.com/very/long/url?",
    );
    expect(mockOnDelete).toHaveBeenCalledWith("test-alias");
  });

  it("does not call onDelete when deletion is cancelled", () => {
    (global.confirm as jest.Mock).mockReturnValue(false);

    render(<UrlList urls={mockUrls} onDelete={mockOnDelete} loading={false} />);

    const deleteButtons = screen.getAllByText("Delete");
    fireEvent.click(deleteButtons[0]);

    expect(mockOnDelete).not.toHaveBeenCalled();
  });

  it("copies URL to clipboard when copy button is clicked", async () => {
    (navigator.clipboard.writeText as jest.Mock).mockResolvedValue(undefined);

    render(<UrlList urls={mockUrls} onDelete={mockOnDelete} loading={false} />);

    const copyButtons = screen.getAllByTitle("Copy to clipboard");
    fireEvent.click(copyButtons[0]);

    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
      "http://short.url/test-alias",
    );
  });
});
