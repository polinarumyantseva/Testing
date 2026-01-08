import { render, screen } from '@testing-library/react';
import { List } from 'src/components/List';

it('отображение списка задач', () => {
	const onDelete = jest.fn();
	const onToggle = jest.fn();

	const items: Task[] = [
		{
			id: '1',
			header: 'купить хлеб',
			done: false,
		},
		{
			id: '2',
			header: 'купить молоко',
			done: false,
		},
		{
			id: '3',
			header: 'выгулять собаку',
			done: true,
		},
	];

	const { rerender, asFragment } = render(<List items={items} onDelete={onDelete} onToggle={onToggle} />);
	const firstRender = asFragment();

	items.pop();

	rerender(<List items={items} onDelete={onDelete} onToggle={onToggle} />);
	const secondRender = asFragment();

	expect(firstRender).toMatchDiffSnapshot(secondRender);
});

it('Список содержит не больше 10 невыполненных задач', () => {
	const onDelete = jest.fn();
	const onToggle = jest.fn();

	const items: Task[] = [];
	for (let i = 0; i < 12; i++) {
		items.push({
			id: `${i}`,
			header: `задача ${i + 1}`,
			done: false,
		});
	}

	render(<List items={items} onDelete={onDelete} onToggle={onToggle} />);

	const renderedTasks = screen.getAllByRole('listitem');

	expect(renderedTasks).toHaveLength(10);
	expect(screen.queryByText('задача 11')).not.toBeInTheDocument();
	expect(screen.queryByText('задача 12')).not.toBeInTheDocument();
});
