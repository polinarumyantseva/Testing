import { cleanup, render, screen } from '@testing-library/react';
import ue from '@testing-library/user-event';
import { App } from 'src/App';
import { store } from 'src/store/configureStore';
import { resetTasks } from 'src/store/taskSlice';

const userEvent = ue.setup({
	advanceTimers: jest.advanceTimersByTime,
});

describe('Список задач', () => {
	beforeEach(() => {
		store.dispatch(resetTasks());
	});

	afterEach(() => {
		cleanup();
	});

	// не содержит выполненные задачи
	// после нажатия на кнопку фильтрации
	it('с включенным фильтром "Скрыть выполненные" в списке задач не отображаются уже завершённые задачи', async () => {
		render(<App />);

		const inputEl = screen.getByRole('textbox');
		const addBtnEl = screen.getByAltText(/добавить/i);

		await userEvent.clear(inputEl);
		await userEvent.type(inputEl, 'Первая задача');
		await userEvent.click(addBtnEl);

		await userEvent.type(inputEl, 'Вторая задача');
		await userEvent.click(addBtnEl);

		const firstTaskItem = screen.getByText('Первая задача').closest('li');
		const firstCheckbox = firstTaskItem!.querySelector('input[type="checkbox"]') as HTMLInputElement;
		await userEvent.click(firstCheckbox);

		const filterBtn = screen.getByRole('button', { name: /скрыть выполненные/i });
		await userEvent.click(filterBtn);

		expect(screen.queryByText('Первая задача')).not.toBeInTheDocument();
		expect(screen.getByText('Вторая задача')).toBeInTheDocument();

		const items = screen.getAllByRole('listitem');
		expect(items).toHaveLength(1);
	});

	// показывает как выполненные, так и не выполненные задачи
	// после повторного нажатия на кнопку фильтрации
	it('с выключенным фильтром "Скрыть выполненные" в списке задач отображаются все задачи', async () => {
		render(<App />);

		const inputEl = screen.getByRole('textbox');
		const addBtnEl = screen.getByAltText(/добавить/i);

		await userEvent.clear(inputEl);
		await userEvent.type(inputEl, 'Первая задача');
		await userEvent.click(addBtnEl);

		await userEvent.type(inputEl, 'Вторая задача');
		await userEvent.click(addBtnEl);

		const firstTaskItem = screen.getByText('Первая задача').closest('li');
		const firstCheckbox = firstTaskItem!.querySelector('input[type="checkbox"]') as HTMLInputElement;
		await userEvent.click(firstCheckbox);

		const filterBtn = screen.getByRole('button', { name: /скрыть выполненные/i });

		await userEvent.click(filterBtn);
		await userEvent.click(filterBtn);

		expect(screen.getByText('Первая задача')).toBeInTheDocument();
		expect(screen.getByText('Вторая задача')).toBeInTheDocument();

		const items = screen.getAllByRole('listitem');
		expect(items).toHaveLength(2);
	});

	it('отображение новых невыполненных задач при включенном фильтре', async () => {
		render(<App />);

		const inputEl = screen.getByRole('textbox');
		const addBtnEl = screen.getByAltText(/добавить/i);

		await userEvent.clear(inputEl);
		await userEvent.type(inputEl, 'Первая задача');
		await userEvent.click(addBtnEl);

		await userEvent.type(inputEl, 'Вторая задача');
		await userEvent.click(addBtnEl);

		const firstTaskItem = screen.getByText('Первая задача').closest('li');
		const firstCheckbox = firstTaskItem!.querySelector('input[type="checkbox"]') as HTMLInputElement;
		await userEvent.click(firstCheckbox);

		const filterBtn = screen.getByRole('button', { name: /скрыть выполненные/i });
		await userEvent.click(filterBtn);

		await userEvent.type(inputEl, 'Третья задача');
		await userEvent.click(addBtnEl);

		expect(screen.queryByText('Первая задача')).not.toBeInTheDocument();
		expect(screen.getByText('Вторая задача')).toBeInTheDocument();
		expect(screen.getByText('Третья задача')).toBeInTheDocument();

		const items = screen.getAllByRole('listitem');
		expect(items).toHaveLength(2);
	});
});
