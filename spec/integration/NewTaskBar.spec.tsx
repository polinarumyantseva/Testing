import { render, screen } from '@testing-library/react';
import { NewTaskBar } from 'src/modules/NewTaskBar';
import ue from '@testing-library/user-event';
import { JestStoreProvider } from '../utils/JestStoreProvider';
import { MAX_UNCOMPLETED_TASKS } from 'src/store/taskSlice';
import { App } from 'src/App';

// 1. Название задачи не должно быть больше 32 символов
// 2. Название задачи не может быть пустым
// 3. Кнопка Добавить должна блокироваться для невалидных значений
// 4. Список не может содержать больше 10 невыполненных задач

const userEvent = ue.setup({
	advanceTimers: jest.advanceTimersByTime,
});

it.each([
	['Длинный неподходящий заголовок тут', true, true],
	['Хороший заголовок', false, false],
	['', true, false],
])('Создание задачи', async (text, isDisabled, isHinted) => {
	render(<NewTaskBar />, {
		wrapper: JestStoreProvider,
	});

	const inputEl = screen.getByRole('textbox');
	const hintEl = screen.getByTestId('input-hint-text');
	const addBtnEl = screen.getByRole('button');

	await userEvent.clear(inputEl);

	if (text) {
		await userEvent.type(inputEl, text);
	}

	expect(inputEl).toHaveValue(text);
	expect(addBtnEl.hasAttribute('disabled')).toBe(isDisabled);
	expect(hintEl.innerHTML.length > 0).toBe(isHinted);
});

it('Список не может содержать больше 10 невыполненных задач', async () => {
	render(<App />);

	const inputEl = screen.getByRole('textbox');
	const addBtnEl = screen.getByRole('button');

	for (let i = 1; i <= MAX_UNCOMPLETED_TASKS; i++) {
		await userEvent.clear(inputEl);
		await userEvent.type(inputEl, `Задача ${i}`);
		await userEvent.click(addBtnEl);
	}

	expect(screen.getAllByRole('listitem')).toHaveLength(MAX_UNCOMPLETED_TASKS);
	expect(inputEl).toBeDisabled();
	expect(addBtnEl).toBeDisabled();
	expect(inputEl).toHaveAttribute(
		'placeholder',
		`Нельзя завести больше ${MAX_UNCOMPLETED_TASKS} невыполненных задач`
	);
});
