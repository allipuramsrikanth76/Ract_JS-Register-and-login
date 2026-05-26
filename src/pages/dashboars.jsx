import "../styles/dashboard.css";

import { useState } from "react";

import {
    LayoutDashboard,
    Users,
    ShoppingBag,
    BarChart3,
    MessageSquare,
    Bell,
    Settings,
    HelpCircle,
    LogOut,
    Menu,
    X,
} from "lucide-react";

function Dashboard() {

    const [isOpen, setIsOpen] = useState(true);

    return (

        <div className="dashboard-container">

            {/* Sidebar */}

            <div className={`sidebar ${isOpen ? "sidebar-open" : "sidebar-close"}`}>

                {/* Top Section */}

                <div>

                    {/* Logo + Toggle */}

                    <div className="sidebar-header">

                        {
                            isOpen && <h1 className="logo-text">Admin Panel</h1>
                        }

                        <button
                            className="toggle-button"
                            onClick={() => setIsOpen(!isOpen)}
                        >

                            {
                                isOpen ? <X size={24} /> : <Menu size={24} />
                            }

                        </button>

                    </div>

                    {/* Profile */}

                    {
                        isOpen && (

                            <div className="profile-section">

                                <img
                                    src="https://i.pravatar.cc/100"
                                    alt="profile"
                                    className="profile-image"
                                />

                                <h3 className="profile-name">
                                    Srikanth
                                </h3>

                                <p className="profile-role">
                                    Admin
                                </p>

                            </div>

                        )
                    }

                    {/* Menu */}

                    <ul className="sidebar-menu">

                        <li className="menu-item active-menu">
                            <LayoutDashboard size={20} />
                            {isOpen && <span>Dashboard</span>}
                        </li>

                        <li className="menu-item">
                            <Users size={20} />
                            {isOpen && <span>Users</span>}
                        </li>

                        <li className="menu-item">
                            <ShoppingBag size={20} />
                            {isOpen && <span>Products</span>}
                        </li>

                        <li className="menu-item">
                            <BarChart3 size={20} />
                            {isOpen && <span>Analytics</span>}
                        </li>

                        <li className="menu-item">
                            <MessageSquare size={20} />
                            {isOpen && <span>Messages</span>}
                        </li>

                        <li className="menu-item">
                            <Bell size={20} />
                            {isOpen && <span>Notifications</span>}
                        </li>

                        <li className="menu-item">
                            <Settings size={20} />
                            {isOpen && <span>Settings</span>}
                        </li>

                        <li className="menu-item">
                            <HelpCircle size={20} />
                            {isOpen && <span>Help</span>}
                        </li>

                    </ul>

                </div>

                {/* Logout */}

                <div className="logout-section">

                    <button className="logout-button">

                        <LogOut size={20} />

                        {
                            isOpen && <span>Logout</span>
                        }

                    </button>

                </div>

            </div>

            {/* Main Content */}

            <div className="main-content">

                <h1 className="dashboard-title">
                    Welcome Back 👋
                </h1>

            </div>

        </div>
    );
}

export default Dashboard;