
import React from 'react';
import TaskTable from './TaskTable';
import NoTasksPlaceholder from './NoTasksPlaceholder';

function TaskList({ tasks, onEdit, onToggleComplete }) {
  if (!tasks?.length) return <NoTasksPlaceholder />;
  return <TaskTable tasks={tasks} onEdit={onEdit} onToggleComplete={onToggleComplete} />;
}

export default TaskList;
