const TodoList = ({ todos, onToggleTodo }) => {
    return (
        <ul>
            {todos.map((todo) => (
                <li
                    key={todo.id}
                    style={{ textDecoration: todo.completed ? "line-through" : "none" }}
                    onClick={() => onToggleTodo(todo.id)}
                >{todo.text}</li>
            ))}
        </ul>
    )
}

export default TodoList;