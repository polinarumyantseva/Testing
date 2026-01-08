import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Empty } from 'src/components/Empty';
import { List } from 'src/components/List';
import { deleteTask, tasksSelector, toggleTask } from 'src/store/taskSlice';

export const TaskList = () => {
	const items = useSelector(tasksSelector);
	const dispatch = useDispatch();
	const [isFilterOn, setIsFilterOn] = useState(false);

	const handleDelete = (id: Task['id']) => {
		dispatch(deleteTask(id));
	};

	const handleToggle = (id: Task['id']) => {
		dispatch(toggleTask(id));
	};

	const visibleItems = isFilterOn ? items.filter((item) => !item.done) : items;

	const handleToggleFilter = () => {
		setIsFilterOn((prev) => !prev);
	};

	return (
		<>
			{items.length > 0 && (
				<button type='button' className='filter-button button' onClick={handleToggleFilter}>
					{isFilterOn ? 'Показать выполненные' : 'Скрыть выполненные'}
				</button>
			)}
			{visibleItems.length > 0 ? (
				<List items={visibleItems} onDelete={handleDelete} onToggle={handleToggle} />
			) : (
				<Empty />
			)}
		</>
	);
};
