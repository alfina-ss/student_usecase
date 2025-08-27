import { render, screen } from '@testing-library/react';
import Student from '../src/components/Student';
import userEvent from '@testing-library/user-event';

const student = { name: 'Alice', grade: 'A' };

describe('Student Component', () => {
  it('renders student name and grade', () => {
    render(<Student student={student} />);
    expect(screen.getByTestId('student-info')).toHaveTextContent('Alice - A');
  });

  it('renders the button', () => {
    render(<Student student={student} />);
    expect(screen.getByRole('button', { name: /mark attendance/i })).toBeInTheDocument();
  });

  it('changes status from Absent to Present when button is clicked', async () => {
    render(<Student student={student} />);

    expect(screen.getByText(/status: absent/i)).toBeInTheDocument();

    const button = screen.getByRole('button', { name: /mark attendance/i });
    await userEvent.click(button);

    expect(screen.getByText(/status: present/i)).toBeInTheDocument();
  });
});
