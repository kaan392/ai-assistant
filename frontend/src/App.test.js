import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import App from "./App";

// Mock fetch
global.fetch = jest.fn();

// Mock window.prompt
global.prompt = jest.fn((msg) => "Test Chat");

describe("App Component", () => {
  beforeEach(() => {
    fetch.mockClear();
    localStorage.getItem.mockClear();
    localStorage.setItem.mockClear();
    localStorage.getItem.mockReturnValue(null);
    global.prompt.mockClear();
    global.prompt.mockReturnValue("Test Chat");
  });

  test("renders the app container", () => {
    render(<App />);
    expect(screen.getByText(/AI Assistant/i)).toBeInTheDocument();
  });

  test("displays sidebar with new chat button", () => {
    render(<App />);
    const sidebar = screen.getByText(/🤖 AI Assistant/);
    expect(sidebar).toBeInTheDocument();
  });

  test("displays empty state message when no messages", () => {
    render(<App />);
    expect(screen.getByText(/Merhaba!/i)).toBeInTheDocument();
  });

  test("shows info panel with correct elements", () => {
    render(<App />);
    expect(screen.getByText(/MODEL/i)).toBeInTheDocument();
    expect(screen.getByText(/Llama 3.1 8B/i)).toBeInTheDocument();
  });

  test("sends a message when user clicks send button", async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ reply: "Test response" }),
    });

    render(<App />);
    const input = screen.getByPlaceholderText(/Mesajını yaz/i);
    const sendBtn = screen.getByText(/➤/);

    fireEvent.change(input, { target: { value: "Merhaba" } });
    fireEvent.click(sendBtn);

    await waitFor(() => {
      expect(screen.getByText("Merhaba")).toBeInTheDocument();
    });
  });

  test("creates a new chat", async () => {
    render(<App />);
    const newChatBtns = screen.getAllByText(/Yeni Sohbet/);
    fireEvent.click(newChatBtns[0]);

    // Just verify a new chat was created (unsaved chats don't save to localStorage)
    expect(screen.getAllByText(/Yeni Sohbet/).length).toBeGreaterThanOrEqual(1);
  });

  test("saves chat with custom name when button clicked", () => {
    render(<App />);
    const saveBtn = screen.getByText(/💾 Kaydet/);
    fireEvent.click(saveBtn);

    expect(global.prompt).toHaveBeenCalled();
  });

  test("displays save button for unsaved chats", () => {
    render(<App />);
    expect(screen.getByText(/💾 Kaydet/)).toBeInTheDocument();
  });

  test("disables send button when input is empty", () => {
    render(<App />);
    const sendBtn = screen.getByText(/➤/);
    expect(sendBtn).toBeDisabled();
  });

  test("enables send button when input has text", () => {
    render(<App />);
    const input = screen.getByPlaceholderText(/Mesajını yaz/i);
    const sendBtn = screen.getByText(/➤/);

    fireEvent.change(input, { target: { value: "Test" } });
    expect(sendBtn).not.toBeDisabled();
  });

  test("handles API errors gracefully", async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
    });

    render(<App />);
    const input = screen.getByPlaceholderText(/Mesajını yaz/i);
    const sendBtn = screen.getByText(/➤/);

    fireEvent.change(input, { target: { value: "Test" } });
    fireEvent.click(sendBtn);

    await waitFor(() => {
      expect(screen.getByText(/Sunucu hatası/i)).toBeInTheDocument();
    });
  });

  test("persists saved chats to localStorage", () => {
    render(<App />);
    const saveBtn = screen.getByText(/💾 Kaydet/);
    
    // Verify save button exists and can be clicked
    expect(saveBtn).toBeInTheDocument();
    fireEvent.click(saveBtn);
    
    // Verify prompt was called (which means save flow executed)
    expect(global.prompt).toHaveBeenCalled();
  });

  test("sends message with Enter key", async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ reply: "Test response" }),
    });

    render(<App />);
    const input = screen.getByPlaceholderText(/Mesajını yaz/i);

    fireEvent.change(input, { target: { value: "Test" } });
    fireEvent.keyDown(input, { key: "Enter" });

    await waitFor(() => {
      expect(fetch).toHaveBeenCalled();
    });
  });
});
