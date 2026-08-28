import React from "react";
import { Link } from "react-router-dom";

function Dashboard() {
    return (
        <div className="dashboard">

            {/* Sidebar */}
            <aside className="sidebar">

                <div className="side-logo">
                    Leave<span>Flow</span>
                </div>

                <nav>

                    <Link to="/dashboard" className="active">
                        <span>▦</span>
                        Dashboard
                    </Link>

                    <Link to="/apply-leave">
                        <span>＋</span>
                        Apply Leave
                    </Link>

                    <Link to="/leave-history">
                        <span>◷</span>
                        Leave History
                    </Link>

                    <Link to="/profile">
                        <span>◯</span>
                        My Profile
                    </Link>

                </nav>

                <div className="sidebar-bottom">

                    <Link to="/">
                        <span>↪</span>
                        Logout
                    </Link>

                </div>

            </aside>


            {/* Main Content */}
            <main className="dashboard-main">

                {/* Header */}
                <header className="dashboard-header">

                    <div>
                        <h1>Good Morning, Employee 👋</h1>

                        <p>
                            Here's your leave overview for this year.
                        </p>
                    </div>

                    <div className="profile">

                        <div className="avatar">
                            EM
                        </div>

                        <div>
                            <strong>Employee</strong>
                            <small>IT Department</small>
                        </div>

                    </div>

                </header>


                {/* Leave Balance */}
                <section>

                    <div className="section-title">

                        <div>
                            <h2>Leave Balance</h2>
                            <p>Your available leave days</p>
                        </div>

                        <Link
                            to="/apply-leave"
                            className="apply-btn"
                        >
                            + Apply Leave
                        </Link>

                    </div>


                    <div className="balance-grid">

                        <div className="balance-card">

                            <div className="balance-icon casual">
                                CL
                            </div>

                            <div>
                                <p>Casual Leave</p>
                                <h3>08 <span>days</span></h3>
                            </div>

                            <div className="progress">
                                <div
                                    style={{ width: "67%" }}
                                ></div>
                            </div>

                            <small>
                                8 of 12 days available
                            </small>

                        </div>


                        <div className="balance-card">

                            <div className="balance-icon medical">
                                ML
                            </div>

                            <div>
                                <p>Medical Leave</p>
                                <h3>10 <span>days</span></h3>
                            </div>

                            <div className="progress">
                                <div
                                    style={{ width: "83%" }}
                                ></div>
                            </div>

                            <small>
                                10 of 12 days available
                            </small>

                        </div>


                        <div className="balance-card">

                            <div className="balance-icon earned">
                                EL
                            </div>

                            <div>
                                <p>Earned Leave</p>
                                <h3>15 <span>days</span></h3>
                            </div>

                            <div className="progress">
                                <div
                                    style={{ width: "75%" }}
                                ></div>
                            </div>

                            <small>
                                15 of 20 days available
                            </small>

                        </div>

                    </div>

                </section>


                {/* Recent Applications */}
                <section className="recent-section">

                    <div className="section-title">

                        <div>
                            <h2>Recent Applications</h2>
                            <p>Your latest leave requests</p>
                        </div>

                        <Link to="/leave-history">
                            View All →
                        </Link>

                    </div>


                    <div className="leave-table">

                        <div className="table-header">
                            <span>Leave Type</span>
                            <span>From</span>
                            <span>To</span>
                            <span>Days</span>
                            <span>Status</span>
                        </div>


                        <div className="table-row">

                            <span>
                                <b className="type-dot casual-dot"></b>
                                Casual Leave
                            </span>

                            <span>12 Aug 2026</span>

                            <span>13 Aug 2026</span>

                            <span>2 Days</span>

                            <span className="status pending">
                                Pending
                            </span>

                        </div>


                        <div className="table-row">

                            <span>
                                <b className="type-dot medical-dot"></b>
                                Medical Leave
                            </span>

                            <span>05 Aug 2026</span>

                            <span>06 Aug 2026</span>

                            <span>2 Days</span>

                            <span className="status approved">
                                Approved
                            </span>

                        </div>


                        <div className="table-row">

                            <span>
                                <b className="type-dot earned-dot"></b>
                                Earned Leave
                            </span>

                            <span>20 Jul 2026</span>

                            <span>22 Jul 2026</span>

                            <span>3 Days</span>

                            <span className="status rejected">
                                Rejected
                            </span>

                        </div>

                    </div>

                </section>

            </main>

        </div>
    );
}

export default Dashboard;