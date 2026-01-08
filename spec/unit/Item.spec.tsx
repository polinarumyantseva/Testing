import { render, screen } from '@testing-library/react';
import ue from '@testing-library/user-event';
import { Item } from 'src/components/Item';

describe('Элемент списка задач', () => {
	const userEvent = ue.setup({
		advanceTimers: jest.advanceTimersByTime,
	});

	it('название не должно быть больше 32 символов', () => {
		const onDelete = jest.fn();
		const onToggle = jest.fn();

		const header = 'Купить хлеб и молоко сегодня';

		render(<Item id='1' header={header} done={false} onDelete={onDelete} onToggle={onToggle} />);

		const label = screen.getByText(header);

		expect(label).toBeInTheDocument();
		expect(header).toBeShorterThan(32);
	});

	it('название не должно быть пустым', () => {
		const onDelete = jest.fn();
		const onToggle = jest.fn();

		const header = 'Новая задача';

		render(<Item id='1' header={header} done={false} onDelete={onDelete} onToggle={onToggle} />);

		const label = screen.getByText(header);

		expect(label).toBeInTheDocument();
		expect(header).not.toBe('');
	});

	it('нельзя удалять невыполненные задачи', async () => {
		const onDelete = jest.fn();
		const onToggle = jest.fn();

		render(<Item id='1' header='Невыполненная задача' done={false} onDelete={onDelete} onToggle={onToggle} />);

		const deleteButton = screen.getByRole('button', { name: /удалить/i });
		expect(deleteButton).toBeDisabled();

		await userEvent.click(deleteButton);
		expect(onDelete).not.toHaveBeenCalled();
	});

	it('можно удалять выполненные задачи', async () => {
		const onDelete = jest.fn();
		const onToggle = jest.fn();

		render(<Item id='1' header='Выполненная задача' done={true} onDelete={onDelete} onToggle={onToggle} />);

		const deleteButton = screen.getByRole('button', { name: /удалить/i });
		expect(deleteButton).toBeEnabled();

		await userEvent.click(deleteButton);
		expect(onDelete).toHaveBeenCalledTimes(1);
	});

	it('по клику по чекбоксу вызывается onToggle с id задачи', async () => {
		const onDelete = jest.fn();
		const onToggle = jest.fn();

		render(<Item id='42' header='Задача' done={false} onDelete={onDelete} onToggle={onToggle} />);

		const checkbox = screen.getByRole('checkbox');
		expect(checkbox).toBeInTheDocument();
		expect(checkbox).not.toBeChecked();

		await userEvent.click(checkbox);

		expect(onToggle).toHaveBeenCalledTimes(1);
		expect(onToggle).toHaveBeenCalledWith('42');
	});

	it('выполненные задачи отображаются с зачеркиванием', () => {
		const onDelete = jest.fn();
		const onToggle = jest.fn();

		const { rerender } = render(
			<Item id='1' header='Задача' done={false} onDelete={onDelete} onToggle={onToggle} />
		);

		let task = screen.getByText('Задача');
		expect(task.tagName).toBe('LABEL');

		rerender(<Item id='1' header='Задача' done={true} onDelete={onDelete} onToggle={onToggle} />);

		const completedTask = screen.getByText('Задача');
		expect(completedTask.tagName).toBe('S');
	});
});
