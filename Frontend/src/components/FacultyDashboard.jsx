import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  FaChalkboardTeacher,
  FaUserGraduate,
  FaCalendarCheck,
  FaTasks,
  FaBullhorn,
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaSignOutAlt,
  FaTimes,
  FaBars,
  FaUpload,
  FaCheckCircle,
  FaTimesCircle,
  FaExchangeAlt,
  FaBook,
  FaFilter,
  FaFileAlt
} from 'react-icons/fa';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './FacultyDashboard.css';

const FacultyDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const username = localStorage.getItem('facultyName') || 'Faculty';

  const [students, setStudents] = useState([]);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search & Filters
  const [studentSearch, setStudentSearch] = useState('');
  const [studentCourseFilter, setStudentCourseFilter] = useState('All');
  const [attendanceSearch, setAttendanceSearch] = useState('');
  const [attendanceCourseFilter, setAttendanceCourseFilter] = useState('All');
  const [attendanceStatusFilter, setAttendanceStatusFilter] = useState('All');

  // Modals
  const [showAddStudentModal, setShowAddStudentModal] = useState(false);
  const [showEditStudentModal, setShowEditStudentModal] = useState(false);
  const [showAddAttendanceModal, setShowAddAttendanceModal] = useState(false);
  const [showAddAssignmentModal, setShowAddAssignmentModal] = useState(false);

  // Student Form State
  const [newStudent, setNewStudent] = useState({ rollNo: '', name: '', course: '', performance: '', image: null });
  const [editingStudent, setEditingStudent] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  // Attendance Form State
  const [newAttendance, setNewAttendance] = useState({ name: '', course: '', status: 'Present', image: null });
  const [attPreviewImage, setAttPreviewImage] = useState(null);

  // Assignments State
  const [assignments, setAssignments] = useState([
    { id: 1, title: 'Binary Search Tree & AVL Trees Lab', course: 'Data Structures', dueDate: '2026-08-15', totalSubmissions: 38, maxMarks: 50, status: 'Active' },
    { id: 2, title: 'Full-Stack MERN Portfolio Application', course: 'Web Development', dueDate: '2026-08-20', totalSubmissions: 42, maxMarks: 100, status: 'Active' },
    { id: 3, title: 'Relational Schema Normalization (3NF/BCNF)', course: 'Database Systems', dueDate: '2026-08-10', totalSubmissions: 45, maxMarks: 40, status: 'Grading' }
  ]);
  const [newAssignment, setNewAssignment] = useState({ title: '', course: 'Data Structures', dueDate: '', maxMarks: '50' });

  // Class Announcements
  const [announcements, setAnnouncements] = useState([
    { id: 1, title: 'Extra Lab Session for Tree Traversals', course: 'Data Structures', date: 'Today, 02:00 PM', venue: 'Lab 3-North' },
    { id: 2, title: 'Final Project Submission Guidelines Updated', course: 'Web Development', date: 'Yesterday', venue: 'Online Portal' }
  ]);
  const [newAnnouncement, setNewAnnouncement] = useState({ title: '', course: 'Data Structures', venue: 'Lab 3-North' });

  // Fetch real-time data from backend
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [studentsRes, attRes] = await Promise.all([
        axios.get('http://localhost:5000/students').catch(() => ({ data: [] })),
        axios.get('http://localhost:5000/attendance').catch(() => ({ data: [] }))
      ]);
      setStudents(studentsRes.data || []);
      setAttendanceRecords(attRes.data || []);
    } catch {
      toast.error('Failed to connect to backend server');
    } finally {
      setLoading(false);
    }
  };

  // --- Student Handlers ---
  const handleStudentFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewStudent({ ...newStudent, image: file });
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleEditStudentFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      setEditingStudent({ ...editingStudent, newImage: file });
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    if (!newStudent.rollNo || !newStudent.name || !newStudent.course) {
      toast.warning('Please enter Roll No, Name, and Course');
      return;
    }

    const form = new FormData();
    Object.keys(newStudent).forEach(key => {
      if (newStudent[key] !== null) form.append(key, newStudent[key]);
    });

    try {
      const res = await axios.post('http://localhost:5000/students', form, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('🎓 Student successfully registered!');
      setStudents(prev => [...prev, res.data]);
      setNewStudent({ rollNo: '', name: '', course: '', performance: '', image: null });
      setPreviewImage(null);
      setShowAddStudentModal(false);
    } catch {
      toast.error('Failed to add student. Ensure backend is running.');
    }
  };

  const openEditModal = (student) => {
    setEditingStudent(student);
    setPreviewImage(student.image ? `http://localhost:5000/uploads/${student.image}` : null);
    setShowEditStudentModal(true);
  };

  const handleUpdateStudent = async (e) => {
    e.preventDefault();
    if (!editingStudent) return;

    const form = new FormData();
    form.append('rollNo', editingStudent.rollNo);
    form.append('name', editingStudent.name);
    form.append('course', editingStudent.course);
    form.append('performance', editingStudent.performance || '');
    if (editingStudent.newImage) {
      form.append('image', editingStudent.newImage);
    }

    try {
      const res = await axios.put(`http://localhost:5000/students/${editingStudent._id}`, form, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Student details updated!');
      setStudents(prev => prev.map(s => s._id === editingStudent._id ? res.data : s));
      setShowEditStudentModal(false);
      setEditingStudent(null);
      setPreviewImage(null);
    } catch {
      toast.error('Failed to update student.');
    }
  };

  const handleDeleteStudent = async (id, name) => {
    if (!window.confirm(`Are you sure you want to remove student "${name}"?`)) return;
    try {
      await axios.delete(`http://localhost:5000/students/${id}`);
      toast.info(`Student "${name}" deleted.`);
      setStudents(prev => prev.filter(s => s._id !== id));
    } catch {
      toast.error('Failed to delete student.');
    }
  };

  // --- Attendance Handlers ---
  const handleAttFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewAttendance({ ...newAttendance, image: file });
      setAttPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleAddAttendance = async (e) => {
    e.preventDefault();
    if (!newAttendance.name || !newAttendance.course) {
      toast.warning('Please provide Student Name and Course');
      return;
    }

    const form = new FormData();
    Object.keys(newAttendance).forEach(key => {
      if (newAttendance[key] !== null) form.append(key, newAttendance[key]);
    });

    try {
      const res = await axios.post('http://localhost:5000/attendance', form, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('📋 Attendance record logged!');
      setAttendanceRecords(prev => [...prev, res.data]);
      setNewAttendance({ name: '', course: '', status: 'Present', image: null });
      setAttPreviewImage(null);
      setShowAddAttendanceModal(false);
    } catch {
      toast.error('Failed to add attendance record.');
    }
  };

  const handleToggleAttendance = async (record) => {
    const updatedStatus = record.status === 'Present' ? 'Absent' : 'Present';
    try {
      const res = await axios.put(`http://localhost:5000/attendance/${record._id}`, { status: updatedStatus });
      setAttendanceRecords(prev => prev.map(r => r._id === record._id ? res.data : r));
      toast.info(`Updated ${record.name} to "${updatedStatus}"`);
    } catch {
      toast.error('Failed to toggle status.');
    }
  };

  const handleDeleteAttendance = async (id, name) => {
    if (!window.confirm(`Delete attendance record for ${name}?`)) return;
    try {
      await axios.delete(`http://localhost:5000/attendance/${id}`);
      setAttendanceRecords(prev => prev.filter(r => r._id !== id));
      toast.info('Attendance record removed');
    } catch {
      toast.error('Delete attendance failed');
    }
  };

  // --- Assignment Handlers ---
  const handleAddAssignment = (e) => {
    e.preventDefault();
    if (!newAssignment.title || !newAssignment.dueDate) {
      toast.warning('Please enter assignment title and due date');
      return;
    }
    const created = {
      id: Date.now(),
      ...newAssignment,
      totalSubmissions: 0,
      status: 'Active'
    };
    setAssignments([created, ...assignments]);
    toast.success('New assignment published!');
    setNewAssignment({ title: '', course: 'Data Structures', dueDate: '', maxMarks: '50' });
    setShowAddAssignmentModal(false);
  };

  // --- Announcement Handlers ---
  const handleAddAnnouncement = (e) => {
    e.preventDefault();
    if (!newAnnouncement.title) return;
    const item = {
      id: Date.now(),
      ...newAnnouncement,
      date: 'Just now'
    };
    setAnnouncements([item, ...announcements]);
    toast.success('Announcement broadcasted to students!');
    setNewAnnouncement({ title: '', course: 'Data Structures', venue: 'Lab 3-North' });
  };

  const handleLogout = () => {
    localStorage.removeItem('facultyName');
    localStorage.removeItem('loggedInUser');
    toast.info('Logged out from Faculty Portal');
    setTimeout(() => {
      window.location.href = '/';
    }, 600);
  };

  // Calculations for KPI Cards
  const totalStudentsCount = students.length;
  const totalAttSessions = attendanceRecords.length;
  const totalPresents = attendanceRecords.filter(r => r.status === 'Present').length;
  const avgAttRate = totalAttSessions > 0 ? ((totalPresents / totalAttSessions) * 100).toFixed(1) : '88.5';

  // Filtered Students
  const filteredStudents = students.filter(s => {
    const query = studentSearch.toLowerCase();
    const matchesSearch = s.name?.toLowerCase().includes(query) ||
                          s.rollNo?.toLowerCase().includes(query) ||
                          s.course?.toLowerCase().includes(query);
    const matchesCourse = studentCourseFilter === 'All' || s.course === studentCourseFilter;
    return matchesSearch && matchesCourse;
  });

  // Filtered Attendance
  const filteredAttendance = attendanceRecords.filter(r => {
    const query = attendanceSearch.toLowerCase();
    const matchesSearch = r.name?.toLowerCase().includes(query) ||
                          r.course?.toLowerCase().includes(query);
    const matchesCourse = attendanceCourseFilter === 'All' || r.course === attendanceCourseFilter;
    const matchesStatus = attendanceStatusFilter === 'All' || r.status === attendanceStatusFilter;
    return matchesSearch && matchesCourse && matchesStatus;
  });

  // Unique courses helper
  const uniqueStudentCourses = ['All', ...new Set(students.map(s => s.course).filter(Boolean))];
  const uniqueAttCourses = ['All', ...new Set(attendanceRecords.map(r => r.course).filter(Boolean))];

  return (
    <div className="fd-wrapper">
      <ToastContainer position="top-right" autoClose={2000} />

      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div className="fd-drawer-backdrop" onClick={() => setMobileMenuOpen(false)}></div>
      )}

      {/* Sidebar */}
      <aside className={`fd-sidebar ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="fd-sidebar-header">
          <div className="fd-logo-icon">
            <FaChalkboardTeacher />
          </div>
          <div className="fd-brand-text">
            <h2>S-Academic</h2>
            <span>Faculty Portal</span>
          </div>
          <button className="fd-sidebar-close" onClick={() => setMobileMenuOpen(false)}>
            <FaTimes />
          </button>
        </div>

        <nav className="fd-nav">
          <div className="fd-nav-label">FACULTY CONTROLS</div>
          <ul>
            <li
              className={activeTab === 'overview' ? 'active' : ''}
              onClick={() => { setActiveTab('overview'); setMobileMenuOpen(false); }}
            >
              <FaChalkboardTeacher className="fd-nav-icon" />
              <span>Teaching Overview</span>
            </li>
            <li
              className={activeTab === 'students' ? 'active' : ''}
              onClick={() => { setActiveTab('students'); setMobileMenuOpen(false); }}
            >
              <FaUserGraduate className="fd-nav-icon" />
              <span>Students Directory</span>
              <span className="fd-pill-badge">{students.length}</span>
            </li>
            <li
              className={activeTab === 'attendance' ? 'active' : ''}
              onClick={() => { setActiveTab('attendance'); setMobileMenuOpen(false); }}
            >
              <FaCalendarCheck className="fd-nav-icon" />
              <span>Attendance Tracker</span>
              <span className="fd-pill-badge highlight">{attendanceRecords.length}</span>
            </li>
            <li
              className={activeTab === 'assignments' ? 'active' : ''}
              onClick={() => { setActiveTab('assignments'); setMobileMenuOpen(false); }}
            >
              <FaTasks className="fd-nav-icon" />
              <span>Assignments & Labs</span>
              <span className="fd-pill-badge">{assignments.length}</span>
            </li>
            <li
              className={activeTab === 'notices' ? 'active' : ''}
              onClick={() => { setActiveTab('notices'); setMobileMenuOpen(false); }}
            >
              <FaBullhorn className="fd-nav-icon" />
              <span>Class Announcements</span>
            </li>
          </ul>
        </nav>

        {/* User Mini Profile in Sidebar */}
        <div className="fd-user-badge">
          <div className="fd-avatar">
            <span>{username.charAt(0).toUpperCase()}</span>
          </div>
          <div className="fd-user-info">
            <h4>Prof. {username}</h4>
            <p>Computer Science Dept.</p>
          </div>
          <button className="fd-logout-btn" title="Logout" onClick={handleLogout}>
            <FaSignOutAlt />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="fd-main">
        {/* Top Navbar */}
        <header className="fd-topbar">
          <div className="fd-topbar-left">
            <button className="fd-hamburger" onClick={() => setMobileMenuOpen(true)}>
              <FaBars />
            </button>
            <div className="fd-greeting">
              <h1>Welcome, <span className="fd-highlight-name">Prof. {username}</span> 👨‍🏫</h1>
              <p>Manage coursework, monitor student attendance, and evaluate academic performance.</p>
            </div>
          </div>

          <div className="fd-topbar-right">
            <button className="fd-btn-primary" onClick={() => setShowAddStudentModal(true)}>
              <FaPlus /> Add Student
            </button>
            <button className="fd-btn-secondary" onClick={() => setShowAddAttendanceModal(true)}>
              <FaCalendarCheck /> Mark Attendance
            </button>
          </div>
        </header>

        {/* Hero KPI Stat Cards */}
        <section className="fd-kpi-grid">
          <div className="fd-kpi-card accent-teal">
            <div className="fd-kpi-icon"><FaUserGraduate /></div>
            <div className="fd-kpi-details">
              <span className="fd-kpi-label">Registered Students</span>
              <div className="fd-kpi-value-row">
                <span className="fd-kpi-value">{totalStudentsCount}</span>
                <span className="fd-status-pill safe">Live Database</span>
              </div>
              <p className="fd-kpi-sub">Across 4 semester divisions</p>
            </div>
          </div>

          <div className="fd-kpi-card accent-sky">
            <div className="fd-kpi-icon"><FaCalendarCheck /></div>
            <div className="fd-kpi-details">
              <span className="fd-kpi-label">Attendance Records</span>
              <div className="fd-kpi-value-row">
                <span className="fd-kpi-value">{totalAttSessions}</span>
                <span className="fd-status-pill info">Sessions Logged</span>
              </div>
              <p className="fd-kpi-sub">Updated real-time with photos</p>
            </div>
          </div>

          <div className="fd-kpi-card accent-purple">
            <div className="fd-kpi-icon"><FaChalkboardTeacher /></div>
            <div className="fd-kpi-details">
              <span className="fd-kpi-label">Average Class Attendance</span>
              <div className="fd-kpi-value-row">
                <span className="fd-kpi-value">{avgAttRate}%</span>
                <span className="fd-status-pill safe">High Ratio</span>
              </div>
              <div className="fd-progress-bar">
                <div className="fd-progress-fill" style={{ width: `${Math.min(Number(avgAttRate), 100)}%` }}></div>
              </div>
            </div>
          </div>

          <div className="fd-kpi-card accent-amber">
            <div className="fd-kpi-icon"><FaTasks /></div>
            <div className="fd-kpi-details">
              <span className="fd-kpi-label">Active Lab Assignments</span>
              <div className="fd-kpi-value-row">
                <span className="fd-kpi-value">{assignments.length}</span>
                <span className="fd-status-pill warn">Pending Review</span>
              </div>
              <p className="fd-kpi-sub">Final submissions in progress</p>
            </div>
          </div>
        </section>

        {/* Tab Body */}
        <div className="fd-tab-body">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="fd-section-fade">
              {/* Quick Actions Bar */}
              <div className="fd-quick-actions">
                <div className="fd-action-card" onClick={() => setShowAddStudentModal(true)}>
                  <div className="fd-action-icon"><FaPlus /></div>
                  <h4>Enroll New Student</h4>
                  <p>Register student details & photo to the department roster</p>
                </div>
                <div className="fd-action-card" onClick={() => setShowAddAttendanceModal(true)}>
                  <div className="fd-action-icon"><FaCalendarCheck /></div>
                  <h4>Log Attendance</h4>
                  <p>Record lecture participation with instant verification</p>
                </div>
                <div className="fd-action-card" onClick={() => setShowAddAssignmentModal(true)}>
                  <div className="fd-action-icon"><FaTasks /></div>
                  <h4>Publish Assignment</h4>
                  <p>Assign project tasks and set grading deadlines</p>
                </div>
                <div className="fd-action-card" onClick={() => setActiveTab('students')}>
                  <div className="fd-action-icon"><FaUserGraduate /></div>
                  <h4>Student Directory</h4>
                  <p>View grade sheets, roll numbers, and contact records</p>
                </div>
              </div>

              {/* Teaching Courses Grid */}
              <div className="fd-card" style={{ marginTop: '24px' }}>
                <div className="fd-card-header">
                  <div>
                    <h3>Allocated Teaching Courses & Syllabi</h3>
                    <p className="fd-card-sub">Semester 4 • 2026 Academic Session</p>
                  </div>
                </div>

                <div className="fd-courses-grid">
                  <div className="fd-course-item">
                    <div className="fd-course-header">
                      <span className="fd-code-pill">CS-401</span>
                      <span className="fd-status-pill safe">In Progress</span>
                    </div>
                    <h4>Data Structures & Algorithms</h4>
                    <p className="fd-desc">Linear lists, trees, graphs, hashing, dynamic programming algorithms</p>
                    <div className="fd-metric-row">
                      <span>Lectures: 32 / 45</span>
                      <span>Enrolled: {students.length || 42} Students</span>
                    </div>
                    <div className="fd-progress-bar">
                      <div className="fd-progress-fill" style={{ width: '71%' }}></div>
                    </div>
                  </div>

                  <div className="fd-course-item">
                    <div className="fd-course-header">
                      <span className="fd-code-pill">CS-405</span>
                      <span className="fd-status-pill safe">In Progress</span>
                    </div>
                    <h4>Web Development Frameworks</h4>
                    <p className="fd-desc">React.js, Node.js REST APIs, MongoDB architecture, component styling</p>
                    <div className="fd-metric-row">
                      <span>Lectures: 28 / 40</span>
                      <span>Enrolled: {students.length || 40} Students</span>
                    </div>
                    <div className="fd-progress-bar">
                      <div className="fd-progress-fill" style={{ width: '70%' }}></div>
                    </div>
                  </div>

                  <div className="fd-course-item">
                    <div className="fd-course-header">
                      <span className="fd-code-pill">CS-302</span>
                      <span className="fd-status-pill safe">In Progress</span>
                    </div>
                    <h4>Database Management Systems</h4>
                    <p className="fd-desc">SQL queries, indexing, query optimization, ACID transactions & NoSQL</p>
                    <div className="fd-metric-row">
                      <span>Lectures: 36 / 45</span>
                      <span>Enrolled: {students.length || 38} Students</span>
                    </div>
                    <div className="fd-progress-bar">
                      <div className="fd-progress-fill" style={{ width: '80%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: STUDENTS DIRECTORY */}
          {activeTab === 'students' && (
            <div className="fd-section-fade">
              <div className="fd-card">
                <div className="fd-card-header flex-col-sm">
                  <div>
                    <h3>Department Student Directory</h3>
                    <p className="fd-card-sub">Manage student profiles, performance indicators, and registered course tracks</p>
                  </div>

                  <div className="fd-actions-row">
                    <div className="fd-search-box">
                      <FaSearch className="fd-search-icon" />
                      <input
                        type="text"
                        placeholder="Search by name, roll, or course..."
                        value={studentSearch}
                        onChange={(e) => setStudentSearch(e.target.value)}
                      />
                    </div>

                    <select
                      className="fd-select"
                      value={studentCourseFilter}
                      onChange={(e) => setStudentCourseFilter(e.target.value)}
                    >
                      {uniqueStudentCourses.map((c, i) => (
                        <option key={i} value={c}>{c === 'All' ? 'All Courses' : c}</option>
                      ))}
                    </select>

                    <button className="fd-btn-primary" onClick={() => setShowAddStudentModal(true)}>
                      <FaPlus /> Add Student
                    </button>
                  </div>
                </div>

                {loading ? (
                  <div className="fd-loader-box"><div className="fd-spinner"></div> Loading student roster...</div>
                ) : filteredStudents.length === 0 ? (
                  <div className="fd-empty-state">
                    <FaUserGraduate className="fd-empty-icon" />
                    <h4>No Students Found</h4>
                    <p>No student records match your current search criteria. Click "+ Add Student" to enroll one.</p>
                  </div>
                ) : (
                  <div className="fd-table-responsive">
                    <table className="fd-table">
                      <thead>
                        <tr>
                          <th>STUDENT</th>
                          <th>ROLL NO</th>
                          <th>COURSE</th>
                          <th>PERFORMANCE</th>
                          <th>ACTIONS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredStudents.map((s) => (
                          <tr key={s._id}>
                            <td>
                              <div className="fd-user-cell">
                                {s.image ? (
                                  <img
                                    src={`http://localhost:5000/uploads/${s.image}`}
                                    alt="student"
                                    className="fd-avatar-img"
                                  />
                                ) : (
                                  <div className="fd-avatar-initials">
                                    {s.name?.charAt(0).toUpperCase()}
                                  </div>
                                )}
                                <div className="fd-user-cell-meta">
                                  <strong>{s.name}</strong>
                                  <span>Active Student</span>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span className="fd-code-pill">{s.rollNo}</span>
                            </td>
                            <td>
                              <span className="fd-tag-pill">{s.course}</span>
                            </td>
                            <td>
                              <span className="fd-status-pill safe">
                                {s.performance || 'Good (A)'}
                              </span>
                            </td>
                            <td>
                              <div className="fd-table-actions">
                                <button
                                  className="fd-icon-btn edit"
                                  title="Edit Student"
                                  onClick={() => openEditModal(s)}
                                >
                                  <FaEdit />
                                </button>
                                <button
                                  className="fd-icon-btn delete"
                                  title="Delete Student"
                                  onClick={() => handleDeleteStudent(s._id, s.name)}
                                >
                                  <FaTrash />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: ATTENDANCE TRACKER */}
          {activeTab === 'attendance' && (
            <div className="fd-section-fade">
              <div className="fd-card">
                <div className="fd-card-header flex-col-sm">
                  <div>
                    <h3>Class Attendance Logs</h3>
                    <p className="fd-card-sub">Real-time attendance record entries with 1-click status toggling</p>
                  </div>

                  <div className="fd-actions-row">
                    <div className="fd-search-box">
                      <FaSearch className="fd-search-icon" />
                      <input
                        type="text"
                        placeholder="Search student or course..."
                        value={attendanceSearch}
                        onChange={(e) => setAttendanceSearch(e.target.value)}
                      />
                    </div>

                    <select
                      className="fd-select"
                      value={attendanceCourseFilter}
                      onChange={(e) => setAttendanceCourseFilter(e.target.value)}
                    >
                      {uniqueAttCourses.map((c, i) => (
                        <option key={i} value={c}>{c === 'All' ? 'All Courses' : c}</option>
                      ))}
                    </select>

                    <select
                      className="fd-select"
                      value={attendanceStatusFilter}
                      onChange={(e) => setAttendanceStatusFilter(e.target.value)}
                    >
                      <option value="All">All Statuses</option>
                      <option value="Present">Present Only</option>
                      <option value="Absent">Absent Only</option>
                    </select>

                    <button className="fd-btn-primary" onClick={() => setShowAddAttendanceModal(true)}>
                      <FaPlus /> Mark Attendance
                    </button>
                  </div>
                </div>

                {loading ? (
                  <div className="fd-loader-box"><div className="fd-spinner"></div> Loading attendance records...</div>
                ) : filteredAttendance.length === 0 ? (
                  <div className="fd-empty-state">
                    <FaCalendarCheck className="fd-empty-icon" />
                    <h4>No Attendance Records Found</h4>
                    <p>Start recording class participation by clicking "+ Mark Attendance".</p>
                  </div>
                ) : (
                  <div className="fd-table-responsive">
                    <table className="fd-table">
                      <thead>
                        <tr>
                          <th>STUDENT</th>
                          <th>COURSE</th>
                          <th>DATE</th>
                          <th>STATUS</th>
                          <th>ACTIONS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredAttendance.map((rec) => (
                          <tr key={rec._id}>
                            <td>
                              <div className="fd-user-cell">
                                {rec.image ? (
                                  <img
                                    src={`http://localhost:5000/uploads/${rec.image}`}
                                    alt="att"
                                    className="fd-avatar-img"
                                  />
                                ) : (
                                  <div className="fd-avatar-initials">
                                    {rec.name?.charAt(0).toUpperCase()}
                                  </div>
                                )}
                                <div className="fd-user-cell-meta">
                                  <strong>{rec.name}</strong>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span className="fd-tag-pill">{rec.course}</span>
                            </td>
                            <td>
                              {rec.date ? new Date(rec.date).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric'
                              }) : 'Today'}
                            </td>
                            <td>
                              <span className={`fd-status-pill ${rec.status === 'Present' ? 'safe' : 'warn'}`}>
                                {rec.status === 'Present' ? <FaCheckCircle /> : <FaTimesCircle />}
                                {rec.status}
                              </span>
                            </td>
                            <td>
                              <div className="fd-table-actions">
                                <button
                                  className="fd-btn-toggle"
                                  title="Toggle Present/Absent"
                                  onClick={() => handleToggleAttendance(rec)}
                                >
                                  <FaExchangeAlt /> Toggle
                                </button>
                                <button
                                  className="fd-icon-btn delete"
                                  title="Delete Attendance"
                                  onClick={() => handleDeleteAttendance(rec._id, rec.name)}
                                >
                                  <FaTrash />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: ASSIGNMENTS */}
          {activeTab === 'assignments' && (
            <div className="fd-section-fade">
              <div className="fd-card">
                <div className="fd-card-header flex-col-sm">
                  <div>
                    <h3>Active Coursework & Lab Assignments</h3>
                    <p className="fd-card-sub">Publish lab exercises, problem sets, and review student progress</p>
                  </div>
                  <button className="fd-btn-primary" onClick={() => setShowAddAssignmentModal(true)}>
                    <FaPlus /> New Assignment
                  </button>
                </div>

                <div className="fd-assignment-grid">
                  {assignments.map((item) => (
                    <div className="fd-assignment-card" key={item.id}>
                      <div className="fd-as-top">
                        <span className="fd-tag-pill">{item.course}</span>
                        <span className={`fd-status-pill ${item.status === 'Active' ? 'safe' : 'warn'}`}>
                          {item.status}
                        </span>
                      </div>
                      <h4>{item.title}</h4>

                      <div className="fd-as-meta">
                        <div>
                          <span className="label">Due Date:</span>
                          <strong>{item.dueDate}</strong>
                        </div>
                        <div>
                          <span className="label">Max Marks:</span>
                          <strong>{item.maxMarks} pts</strong>
                        </div>
                        <div>
                          <span className="label">Submissions:</span>
                          <strong className="text-emerald">{item.totalSubmissions} Submitted</strong>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: NOTICES */}
          {activeTab === 'notices' && (
            <div className="fd-section-fade">
              <div className="fd-grid-2">
                {/* Broadcast Form */}
                <div className="fd-card">
                  <div className="fd-card-header">
                    <h3>📢 Broadcast Notice to Students</h3>
                  </div>
                  <form onSubmit={handleAddAnnouncement} className="fd-form-vertical">
                    <div className="fd-form-group">
                      <label>Notice Headline / Title</label>
                      <input
                        type="text"
                        placeholder="e.g., Lab Session Rescheduled to Room 302"
                        value={newAnnouncement.title}
                        onChange={(e) => setNewAnnouncement({ ...newAnnouncement, title: e.target.value })}
                        required
                      />
                    </div>
                    <div className="fd-form-group">
                      <label>Target Course</label>
                      <select
                        value={newAnnouncement.course}
                        onChange={(e) => setNewAnnouncement({ ...newAnnouncement, course: e.target.value })}
                      >
                        <option value="Data Structures">Data Structures & Algorithms</option>
                        <option value="Web Development">Web Development Frameworks</option>
                        <option value="Database Systems">Database Management Systems</option>
                        <option value="All Classes">All Classes (General Notice)</option>
                      </select>
                    </div>
                    <div className="fd-form-group">
                      <label>Location / Mode</label>
                      <input
                        type="text"
                        placeholder="e.g. Lab 3-North or Google Meet"
                        value={newAnnouncement.venue}
                        onChange={(e) => setNewAnnouncement({ ...newAnnouncement, venue: e.target.value })}
                      />
                    </div>
                    <button type="submit" className="fd-btn-primary">
                      Broadcast Announcement
                    </button>
                  </form>
                </div>

                {/* Broadcast History */}
                <div className="fd-card">
                  <div className="fd-card-header">
                    <h3>Recent Announcements</h3>
                  </div>
                  <div className="fd-notices-list">
                    {announcements.map((an) => (
                      <div className="fd-notice-item" key={an.id}>
                        <div className="fd-notice-badge">
                          <FaBullhorn />
                        </div>
                        <div className="fd-notice-content">
                          <h4>{an.title}</h4>
                          <p>Target: <strong>{an.course}</strong> • Venue: {an.venue}</p>
                          <span className="fd-notice-time">{an.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* ========================================================
          MODAL: ADD NEW STUDENT
         ======================================================== */}
      {showAddStudentModal && (
        <div className="fd-modal-backdrop" onClick={() => setShowAddStudentModal(false)}>
          <div className="fd-modal" onClick={(e) => e.stopPropagation()}>
            <div className="fd-modal-header">
              <h3>Enroll New Student</h3>
              <button className="fd-modal-close" onClick={() => setShowAddStudentModal(false)}>
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleAddStudent} className="fd-modal-body">
              <div className="fd-form-group">
                <label>Roll Number *</label>
                <input
                  type="text"
                  placeholder="e.g., 2024-BCA-042"
                  value={newStudent.rollNo}
                  onChange={(e) => setNewStudent({ ...newStudent, rollNo: e.target.value })}
                  required
                />
              </div>

              <div className="fd-form-group">
                <label>Student Full Name *</label>
                <input
                  type="text"
                  placeholder="e.g., Nilesh Mistry"
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                  required
                />
              </div>

              <div className="fd-form-group">
                <label>Enrolled Program / Course *</label>
                <input
                  type="text"
                  placeholder="e.g., BCA or B.Tech CS"
                  value={newStudent.course}
                  onChange={(e) => setNewStudent({ ...newStudent, course: e.target.value })}
                  required
                />
              </div>

              <div className="fd-form-group">
                <label>Performance Grade / CGPA</label>
                <input
                  type="text"
                  placeholder="e.g., 8.8 CGPA or Grade A"
                  value={newStudent.performance}
                  onChange={(e) => setNewStudent({ ...newStudent, performance: e.target.value })}
                />
              </div>

              <div className="fd-form-group">
                <label>Student Profile Image (Optional)</label>
                <div className="fd-file-dropzone">
                  <input type="file" accept="image/*" onChange={handleStudentFile} id="add-student-file" />
                  <label htmlFor="add-student-file" className="fd-file-label">
                    <FaUpload /> Choose Photo
                  </label>
                  {previewImage && (
                    <img src={previewImage} alt="preview" className="fd-preview-thumb" />
                  )}
                </div>
              </div>

              <div className="fd-modal-footer">
                <button type="button" className="fd-btn-secondary" onClick={() => setShowAddStudentModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="fd-btn-primary">
                  Save Student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================
          MODAL: EDIT STUDENT
         ======================================================== */}
      {showEditStudentModal && editingStudent && (
        <div className="fd-modal-backdrop" onClick={() => setShowEditStudentModal(false)}>
          <div className="fd-modal" onClick={(e) => e.stopPropagation()}>
            <div className="fd-modal-header">
              <h3>Edit Student Information</h3>
              <button className="fd-modal-close" onClick={() => setShowEditStudentModal(false)}>
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleUpdateStudent} className="fd-modal-body">
              <div className="fd-form-group">
                <label>Roll Number</label>
                <input
                  type="text"
                  value={editingStudent.rollNo}
                  onChange={(e) => setEditingStudent({ ...editingStudent, rollNo: e.target.value })}
                  required
                />
              </div>

              <div className="fd-form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={editingStudent.name}
                  onChange={(e) => setEditingStudent({ ...editingStudent, name: e.target.value })}
                  required
                />
              </div>

              <div className="fd-form-group">
                <label>Course / Program</label>
                <input
                  type="text"
                  value={editingStudent.course}
                  onChange={(e) => setEditingStudent({ ...editingStudent, course: e.target.value })}
                  required
                />
              </div>

              <div className="fd-form-group">
                <label>Performance Rating</label>
                <input
                  type="text"
                  value={editingStudent.performance}
                  onChange={(e) => setEditingStudent({ ...editingStudent, performance: e.target.value })}
                />
              </div>

              <div className="fd-form-group">
                <label>Update Profile Image</label>
                <div className="fd-file-dropzone">
                  <input type="file" accept="image/*" onChange={handleEditStudentFile} id="edit-student-file" />
                  <label htmlFor="edit-student-file" className="fd-file-label">
                    <FaUpload /> Change Photo
                  </label>
                  {previewImage && (
                    <img src={previewImage} alt="preview" className="fd-preview-thumb" />
                  )}
                </div>
              </div>

              <div className="fd-modal-footer">
                <button type="button" className="fd-btn-secondary" onClick={() => setShowEditStudentModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="fd-btn-primary">
                  Update Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================
          MODAL: RECORD ATTENDANCE
         ======================================================== */}
      {showAddAttendanceModal && (
        <div className="fd-modal-backdrop" onClick={() => setShowAddAttendanceModal(false)}>
          <div className="fd-modal" onClick={(e) => e.stopPropagation()}>
            <div className="fd-modal-header">
              <h3>Log Attendance Record</h3>
              <button className="fd-modal-close" onClick={() => setShowAddAttendanceModal(false)}>
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleAddAttendance} className="fd-modal-body">
              <div className="fd-form-group">
                <label>Student Name *</label>
                <input
                  type="text"
                  placeholder="e.g., Nilesh Mistry"
                  list="students-list"
                  value={newAttendance.name}
                  onChange={(e) => setNewAttendance({ ...newAttendance, name: e.target.value })}
                  required
                />
                <datalist id="students-list">
                  {students.map(s => <option key={s._id} value={s.name} />)}
                </datalist>
              </div>

              <div className="fd-form-group">
                <label>Course *</label>
                <input
                  type="text"
                  placeholder="e.g., Web Development"
                  value={newAttendance.course}
                  onChange={(e) => setNewAttendance({ ...newAttendance, course: e.target.value })}
                  required
                />
              </div>

              <div className="fd-form-group">
                <label>Status *</label>
                <select
                  value={newAttendance.status}
                  onChange={(e) => setNewAttendance({ ...newAttendance, status: e.target.value })}
                >
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                </select>
              </div>

              <div className="fd-form-group">
                <label>Lecture Snapshot / Verification Photo</label>
                <div className="fd-file-dropzone">
                  <input type="file" accept="image/*" onChange={handleAttFile} id="add-att-file" />
                  <label htmlFor="add-att-file" className="fd-file-label">
                    <FaUpload /> Upload Photo
                  </label>
                  {attPreviewImage && (
                    <img src={attPreviewImage} alt="att preview" className="fd-preview-thumb" />
                  )}
                </div>
              </div>

              <div className="fd-modal-footer">
                <button type="button" className="fd-btn-secondary" onClick={() => setShowAddAttendanceModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="fd-btn-primary">
                  Submit Attendance
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================
          MODAL: NEW ASSIGNMENT
         ======================================================== */}
      {showAddAssignmentModal && (
        <div className="fd-modal-backdrop" onClick={() => setShowAddAssignmentModal(false)}>
          <div className="fd-modal" onClick={(e) => e.stopPropagation()}>
            <div className="fd-modal-header">
              <h3>Publish Course Assignment</h3>
              <button className="fd-modal-close" onClick={() => setShowAddAssignmentModal(false)}>
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleAddAssignment} className="fd-modal-body">
              <div className="fd-form-group">
                <label>Assignment Title *</label>
                <input
                  type="text"
                  placeholder="e.g., Dijkstra's Shortest Path Algorithm Lab"
                  value={newAssignment.title}
                  onChange={(e) => setNewAssignment({ ...newAssignment, title: e.target.value })}
                  required
                />
              </div>

              <div className="fd-form-group">
                <label>Course Track</label>
                <select
                  value={newAssignment.course}
                  onChange={(e) => setNewAssignment({ ...newAssignment, course: e.target.value })}
                >
                  <option value="Data Structures">Data Structures & Algorithms</option>
                  <option value="Web Development">Web Development Frameworks</option>
                  <option value="Database Systems">Database Management Systems</option>
                </select>
              </div>

              <div className="fd-form-group">
                <label>Due Date *</label>
                <input
                  type="date"
                  value={newAssignment.dueDate}
                  onChange={(e) => setNewAssignment({ ...newAssignment, dueDate: e.target.value })}
                  required
                />
              </div>

              <div className="fd-form-group">
                <label>Maximum Marks (Points)</label>
                <input
                  type="number"
                  value={newAssignment.maxMarks}
                  onChange={(e) => setNewAssignment({ ...newAssignment, maxMarks: e.target.value })}
                />
              </div>

              <div className="fd-modal-footer">
                <button type="button" className="fd-btn-secondary" onClick={() => setShowAddAssignmentModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="fd-btn-primary">
                  Publish to Students
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FacultyDashboard;
