import { useState } from 'react';
import { AddButton } from 'src/components/AddButton';
import { Input } from 'src/components/Input';
import { validateHeaderMax, validateHeaderMin } from 'src/utils/helpers';
import { useDispatch, useSelector } from 'react-redux';
import { MAX_UNCOMPLETED_TASKS, addTask, uncompleteLimitReached } from 'src/store/taskSlice';

import './styles.css';

export const NewTaskBar = () => {
	const [value, setValue] = useState('');
	const dispatch = useDispatch();
	const limitReached = useSelector(uncompleteLimitReached);

	const handleAdd = () => {
		if (limitReached) {
			return;
		}

		if (validateHeaderMax(value)) {
			dispatch(addTask(value));
			setValue('');
		}
	};

	const disabled = !validateHeaderMin(value) || !validateHeaderMax(value) || limitReached;

	return (
		<div className='new-task-bar'>
			<Input
				value={value}
				onChange={(val) => setValue(val)}
				disabled={limitReached}
				disabledMessage={`Нельзя завести больше ${MAX_UNCOMPLETED_TASKS} невыполненных задач`}
			/>
			<AddButton onClick={handleAdd} disabled={disabled} />
		</div>
	);
};
