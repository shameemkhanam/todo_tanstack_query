import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { fetchTodos, addTodo, removeTodo, updateTodo, type Todo } from './services/api';

export default function TodoList() {
    const queryClient = useQueryClient();
    const [newTodo, setNewTodo] = useState('');

    // fetch todos
    const { data: todos = [], isLoading, error } = useQuery<Todo[]>({
        queryKey: ['todos'],
        queryFn: fetchTodos
    });

    // add todo
    const addMutation = useMutation({
        mutationFn: addTodo,
        onSuccess: () => queryClient.invalidateQueries({queryKey: ['todos']}),
    });

    // remove todo
    const removeMutation = useMutation({
        mutationFn: removeTodo,
        onSuccess: () => queryClient.invalidateQueries({queryKey: ['todos']}),
    });

    // update todo
    const updateMutation = useMutation({
        mutationFn: updateTodo,
        onSuccess: () => queryClient.invalidateQueries({queryKey: ['todos']}),
    });

    if (isLoading) return <p>Loading todos...</p>;
    if (error) return <p>Error loading todos</p>;

    const handleAdd = () => {
        if (!newTodo.trim()) return;
        addMutation.mutate(newTodo);
        setNewTodo('');
    };

    const handleRemove = (id: number) => removeMutation.mutate(id);

    const handleToggle = (todo: Todo) => {
        updateMutation.mutate({ ...todo, completed: !todo.completed });
    };

    return (
        <div style={{ maxWidth: 400, margin: '20px auto' }}>
            <h1>Todo App</h1>

            <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                <input
                    value={newTodo}
                    onChange={e => setNewTodo(e.target.value)}
                    placeholder="New todo"
                />
                <button onClick={handleAdd}>Add</button>
            </div>

            <ul style={{ listStyle: 'none', padding: 0 }}>
                {todos.slice(0, 10).map(todo => (
                    <li
                        key={todo.id}
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            padding: '8px 0',
                            borderBottom: '1px solid #eee',
                        }}
                    >
                        <span
                            style={{ textDecoration: todo.completed ? 'line-through' : 'none', cursor: 'pointer' }}
                            onClick={() => handleToggle(todo)}
                        >
                            {todo.title}
                        </span>
                        <button
                            style={{ background: 'red', color: 'white', border: 'none', padding: '4px 8px', cursor: 'pointer' }}
                            onClick={() => handleRemove(todo.id)}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
