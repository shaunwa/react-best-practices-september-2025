import { useState } from 'react';
import TodoList from './TodoList';

const TodoApp = () => {
    const [todos, setTodos] = useState([
        { id: 1, text: "Learn React", completed: false },
        { id: 2, text: "Build a Todo App", completed: false },
    ]);

    const toggleTodo = (id) => {
        setTodos((prev) => prev.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo))
    }

    return (
        <>
        <div>
            <h1>My Todos</h1>
            <TodoList todos={todos} onToggleTodo={toggleTodo} />
        </div>
        <div>
            <h1>Most Popular Todo List Items Today</h1>
            <TodoList todos={[{ id: 3, text: "Order Pizza", completed: false}]} onToggleTodo={() => {}} />
        </div>
        </>
    )
}

export default TodoApp;