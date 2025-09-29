import axios from "axios";

export type Todo = {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
};

const API_URL = "https://jsonplaceholder.typicode.com/todos";


// fetch todos
export async function fetchTodos(): Promise<Todo[]> {
    const res = await axios.get<Todo[]>(API_URL);
    return res.data;
}

// add todo
export async function addTodo(title: string): Promise<Todo> {
    const res = await axios.post<Todo>(API_URL, {
        title,
        completed: false,
        userId: 1,
    });
    return res.data;
}

// remove todo
export async function removeTodo(id: number): Promise<{ id: number }> {
    await axios.delete(`${API_URL}/${id}`);
    return { id }; // deleted id
}

// update todo (toggle completed)
export async function updateTodo(todo: Todo): Promise<Todo> {
    const res = await axios.put<Todo>(`${API_URL}/${todo.id}`, todo);
    return res.data;
}
