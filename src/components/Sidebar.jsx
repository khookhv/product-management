import { Link } from 'react-router-dom';
import './Sidebar.css';

function Sidebar() {
    return (
        <aside className="sidebar">
            <h2 className="logo">Product<span>Hub.</span></h2>

            <nav>
                <Link to="/">Dashboard</Link>

                <Link to="/products">Products</Link>

                <Link to="/settings">Settings</Link>
            </nav>

            <div className="sidebar-footer">
                <p>Product Management</p>
                <small>Version 1.0</small>
            </div>
        </aside>
    );
}

export default Sidebar;