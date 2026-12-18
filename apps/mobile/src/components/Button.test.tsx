import {
  render,
  screen,
  userEvent,
} from '@testing-library/react-native';

import Button from './Button';
import { colors } from '../theme/colors';


describe('Button', () => {
    it('renders the provided title', async () => {
        await render(
            <Button title="Get Started" onPress={() => {}} />
        );

        expect(screen.getByText('Get Started')).toBeTruthy();
    });

    it('calls onPress when pressed', async() => {
        // Arrange
        const mockOnPress = jest.fn();
        const user = userEvent.setup();

        await render(
            <Button title="Get Started" onPress={mockOnPress} />
        );

        // Act
        await user.press(screen.getByRole('button', { name: 'Get Started' })
        );

        // Assert
        expect(mockOnPress).toHaveBeenCalledTimes(1);
    });

    it('renders secondary button with a transparent background', async() => {

        // Arrange
        await render(
            <Button 
                title="Continue as guest" 
                variant="secondary"
                onPress={jest.fn()}
            />
        );

        // Act
        const button = screen.getByRole('button', {
            name: "Continue as guest",
        });

        // Assert
        expect(button).toHaveStyle({
            backgroundColor: 'transparent',
        });

    })

    it('renders the primary button with a green background', async() => {

        // Arrange
        await render(
            <Button
                title="Get started"
                variant="primary"
                onPress= {jest.fn()}
            />
        );

        // Act
        const button = screen.getByRole('button', {
            name: "Get started",
        });

        // Assert 
        expect(button).toHaveStyle({
            backgroundColor: colors.primary
        });

    });


});