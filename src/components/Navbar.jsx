function Navbar() {
    return (
        <header className="navbar">
            <div>
                <h2>Dashboard</h2>
                <p>Welcome back! Here's what's happening today.</p>
            </div>

            <div className="profile">
                <span>Admin</span>
                <div className="avatar">A</div>
            </div>
        </header>
    );
}

export default Navbar;