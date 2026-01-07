import { render, screen } from '@testing-library/react';
import ue from '@testing-library/user-event';
import { App } from 'src/App';

const userEvent = ue.setup({
	advanceTimers: jest.advanceTimersByTime,
});

describe('Оповещение при выполнении задачи', () => {
	it('появляется при завершении задачи и содержит заголовок задачи', async () => {
		render(<App />);

		const inputEl = screen.getByRole('textbox');
		const addBtnEl = screen.getByAltText(/Добавить/i);

		await userEvent.type(inputEl, 'Новая задача');
		await userEvent.click(addBtnEl);

		const checkbox = screen.getByRole('checkbox');
		await userEvent.click(checkbox);

		const notificationText = 'Задача "Новая задача" завершена';
		const notifier = await screen.findByText(notificationText);

		expect(notifier).toBeInTheDocument();
	});

	it('одновременно может отображаться только одно оповещение', async () => {
		render(<App />);

		const inputEl = screen.getByRole('textbox');
		const addBtnEl = screen.getByAltText(/Добавить/i);

		await userEvent.type(inputEl, 'Первая задача');
		await userEvent.click(addBtnEl);

		await userEvent.type(inputEl, 'Вторая задача');
		await userEvent.click(addBtnEl);

		const firstNotificationText = 'Задача "Первая задача" завершена';
		const secondNotificationText = 'Задача "Вторая задача" завершена';

		const firstTaskItem = screen.getByText('Первая задача').closest('li');
		const secondTaskItem = screen.getByText('Вторая задача').closest('li');

		const firstCheckbox = firstTaskItem!.querySelector('input[type="checkbox"]') as HTMLInputElement;
		await userEvent.click(firstCheckbox);
		await screen.findByText(firstNotificationText);

		const secondCheckbox = secondTaskItem!.querySelector('input[type="checkbox"]') as HTMLInputElement;
		await userEvent.click(secondCheckbox);
		const secondNotifier = await screen.findByText(secondNotificationText);

		expect(secondNotifier).toBeInTheDocument();
		expect(screen.queryByText(firstNotificationText)).not.toBeInTheDocument();
	});
});
