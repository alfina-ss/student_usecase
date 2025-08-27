import { render, screen } from "@testing-library/react"
import Header from "../src/components/Header"

describe('Header Component', () => {
  it('renders the appbar with title', () => {
    render(<Header />);
    expect(screen.getByText(/student dashboard/i)).toBeInTheDocument();
  });

  it('renders the Login button', () => {
    render(<Header />);
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
  });
});