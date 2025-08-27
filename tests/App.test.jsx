import { render, screen } from '@testing-library/react';
import App from '../src/App';

describe('App Component', () => {
    it('renders Header and all StudentCards', () => {
        render(<App />);

        expect(screen.getByText(/student dashboard/i)).toBeInTheDocument();

    
        const students = ['Roy - A', 'Anna - A', 'Sam - B'];
        students.forEach((name) => {
            expect(screen.getByText(name)).toBeInTheDocument();
        });
    });
});
