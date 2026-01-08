import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { RootState } from './configureStore';

export interface taskListState {
	list: Task[];
	notification: string;
}

export const MAX_UNCOMPLETED_TASKS = 10;

const getUncompletedCount = (list: Task[]) => list.filter((x) => !x.done).length;

const initialState: taskListState = {
	list: [],
	notification: '',
};

export const taskListSlice = createSlice({
	name: 'taskList',
	initialState,
	reducers: {
		resetTasks: () => initialState,
		addTask: (state, action: PayloadAction<Task['header']>) => {
			if (getUncompletedCount(state.list) >= MAX_UNCOMPLETED_TASKS) {
				return;
			}

			state.list.push({
				id: crypto.randomUUID(),
				header: action.payload,
				done: false,
			});
		},
		completeTask: (state, action: PayloadAction<Task['id']>) => {
			const task = state.list.find((x) => x.id === action.payload);

			if (task) {
				task.done = true;
			}
		},
		toggleTask: (state, action: PayloadAction<Task['id']>) => {
			const task = state.list.find((x) => x.id === action.payload);

			if (!task) {
				return;
			}

			if (task.done) {
				if (getUncompletedCount(state.list) >= MAX_UNCOMPLETED_TASKS) {
					return;
				}

				task.done = false;
				return;
			}

			task.done = true;
			state.notification = `Задача "${task.header}" завершена`;
		},
		deleteTask: (state, action: PayloadAction<Task['id']>) => {
			state.list = state.list.filter((x) => x.id !== action.payload);
		},
		setNotification: (state, action: PayloadAction<Task['header']>) => {
			state.notification = `Задача "${action.payload}" завершена`;
		},
		clearNotification: (state) => {
			state.notification = '';
		},
	},
});

export const { addTask, completeTask, deleteTask, toggleTask, clearNotification, resetTasks } = taskListSlice.actions;

export default taskListSlice.reducer;

export const tasksSelector = (state: RootState) => state.taskList.list;

export const fullCount = (state: RootState) => state.taskList.list.length;

export const completeCount = (state: RootState) => state.taskList.list.filter((x) => x.done).length;

export const uncompleteCount = (state: RootState) => state.taskList.list.filter((x) => !x.done).length;

export const uncompleteLimitReached = (state: RootState) => uncompleteCount(state) >= MAX_UNCOMPLETED_TASKS;

export const getNotification = (state: RootState) => state.taskList.notification;
