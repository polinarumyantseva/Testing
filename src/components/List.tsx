import { useMemo } from 'react';
import { Item } from './Item';
import { MAX_UNCOMPLETED_TASKS } from 'src/store/taskSlice';

type Props = {
	items: Task[];
	onDelete: (id: Task['id']) => void;
	onToggle: (id: Task['id']) => void;
};

const limitUncompletedTasks = (items: Task[]) => {
	let uncompletedLeft = MAX_UNCOMPLETED_TASKS;

	return items.filter((item) => {
		if (item.done) {
			return true;
		}

		if (uncompletedLeft <= 0) {
			return false;
		}

		uncompletedLeft -= 1;
		return true;
	});
};

export const List = ({ items, onDelete, onToggle }: Props) => {
	const visibleItems = useMemo(() => limitUncompletedTasks(items), [items]);

	return (
		<ul className='task-list tasks'>
			{visibleItems.map((item) => (
				<Item {...item} key={item.id} onDelete={onDelete} onToggle={onToggle} />
			))}
		</ul>
	);
};
