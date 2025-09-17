export function Card({ title, children }) {
    return (
        <div style={{ border: "1px solid gray", padding: "1rem", margin: "1rem" }}>
            <h2>{title}</h2>
            <div>{children}</div>
        </div>
    );
}

export function Profile({ name = "N/A", bio = "Hi, I'm using the card app" }) {
    return (
        <div>
            <h3>{name}</h3>
            <p>{bio}</p>
        </div>
    )
}

export function Product({ name, description }) {
    return (
        <div>
            <p>{name}</p>
            <p>{description}</p>
        </div>
    )
}