export const NavBar = () => {

    const theStyles = {
        border: "2px yellow solid",
        // Viewport width: 50vw is 50% of the viewport width. If written as 50%, it would be 50% of the parent.
        width: "50vw",
        margin: "0 auto"
    }

    return (
        <h1 style={theStyles}>I am the Navbar Component</h1>
    )
}

