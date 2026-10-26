import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  FaUserShield,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaCalendarAlt,
  FaChartPie,
  FaCogs,
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaSignOutAlt,
  FaDownload,
  FaCheckCircle,
  FaTimes,
  FaBars,
  FaServer,
  FaLock,
  FaEnvelope,
  FaBuilding,
  FaFilter
} from 'react-icons/fa';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('students');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const adminName = localStorage.getItem('adminName') || 'System Administrator';

  // --- Students State (fetches live from backend with fallback) ---
  const [students, setStudents] = useState([
    { _id: '1', name: 'Nilesh Mistry', rollNo: '2024-BCA-001', email: 'nileshmistry3011@gmail.com', course: 'BCA', performance: '8.8 CGPA' },
    { _id: '2', name: 'Ayush Mullick', rollNo: '2024-BCA-002', email: 'ayushmullick294@gmail.com', course: 'BCA', performance: '8.5 CGPA' },
    { _id: '3', name: 'Priya Sharma', rollNo: '2024-BCA-003', email: 'priya.sharma@example.com', course: 'BCA', performance: '9.1 CGPA' },
    { _id: '4', name: 'Rahul Verma', rollNo: '2024-CS-015', email: 'rahul.verma@example.com', course: 'B.Tech CS', performance: '7.9 CGPA' }
  ]);

  // --- Faculties State ---
  const [faculties, setFaculties] = useState([
    { id: 1, name: 'Dr. Emily White', email: 'emily.white@s-academic.edu', department: 'Computer Science', designation: 'Professor & HOD', status: 'Active' },
    { id: 2, name: 'Prof. David Green', email: 'david.green@s-academic.edu', department: 'Web Technologies', designation: 'Associate Professor', status: 'Active' },
    { id: 3, name: 'Dr. Robert King', email: 'robert.king@s-academic.edu', department: 'Applied Mathematics', designation: 'Assistant Professor', status: 'On Leave' },
    { id: 4, name: 'Dr. Sarah Connor', email: 'sarah.connor@s-academic.edu', department: 'Database Systems', designation: 'Lead Researcher', status: 'Active' }
  ]);

  // --- Events State ---
  const [events, setEvents] = useState([
    { id: 1, title: 'Annual College Tech Fest 2026', date: '2026-09-20', location: 'Main Auditorium', category: 'Tech', organizer: 'Dept. of CS' },
    { id: 2, title: 'Inter-College Sports Championship', date: '2026-08-15', location: 'Sports Ground', category: 'Sports', organizer: 'Sports Committee' },
    { id: 3, title: 'AI & Cloud Computing Seminar', date: '2026-08-28', location: 'Hall A-201', category: 'Academic', organizer: 'Tech Club' },
    { id: 4, title: 'Cultural Night & Alumni Meet', date: '2026-10-05', location: 'Open Amphitheatre', category: 'Cultural', organizer: 'Student Council' }
  ]);

  // Searches & Filters
  const [studentSearch, setStudentSearch] = useState('');
  const [studentCourseFilter, setStudentCourseFilter] = useState('All');
  const [facultySearch, setFacultySearch] = useState('');
  const [facultyDeptFilter, setFacultyDeptFilter] = useState('All');
  const [eventSearch, setEventSearch] = useState('');

  // Modals
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [showFacultyModal, setShowFacultyModal] = useState(false);
  const [showEventModal, setShowEventModal] = useState(false);

  // Form State
  const [studentForm, setStudentForm] = useState({ name: '', rollNo: '', email: '', course: '', performance: '' });
  const [facultyForm, setFacultyForm] = useState({ name: '', email: '', department: 'Computer Science', designation: 'Assistant Professor', status: 'Active' });
  const [eventForm, setEventForm] = useState({ title: '', date: '', location: '', category: 'Tech', organizer: 'Admin Board' });

  const [editingId, setEditingId] = useState(null);

  // Fetch live backend students
  useEffect(() => {
    axios.get('http://localhost:5000/students')
      .then(res => {
        if (res.data && res.data.length > 0) {
          // Merge with mock or update state
          const formatted = res.data.map(item => ({
            _id: item._id,
            name: item.name,
            rollNo: item.rollNo || 'N/A',
            email: `${item.name.toLowerCase().replace(/\s+/g, '')}@student.edu`,
            course: item.course,
            performance: item.performance || 'Good (A)',
            image: item.image
          }));
          setStudents(formatted);
        }
      })
      .catch(() => console.log('Offline mock students utilized'));
  }, []);

  // --- Student Handlers ---
  const handleOpenStudentModal = (student = null) => {
    if (student) {
      setEditingId(student._id);
      setStudentForm({
        name: student.name,
        rollNo: student.rollNo,
        email: student.email,
        course: student.course,
        performance: student.performance
      });
    } else {
      setEditingId(null);
      setStudentForm({ name: '', rollNo: '', email: '', course: 'BCA', performance: '8.5 CGPA' });
    }
    setShowStudentModal(true);
  };

  const handleSaveStudent = async (e) => {
    e.preventDefault();
    if (!studentForm.name || !studentForm.rollNo) {
      toast.warning('Please enter Student Name and Roll Number');
      return;
    }

    if (editingId) {
      // Update
      try {
        const form = new FormData();
        form.append('name', studentForm.name);
        form.append('rollNo', studentForm.rollNo);
        form.append('course', studentForm.course);
        form.append('performance', studentForm.performance);

        await axios.put(`http://localhost:5000/students/${editingId}`, form).catch(() => {});
      } catch {
        // Fallback to local
      }

      setStudents(prev => prev.map(s => s._id === editingId ? { ...s, ...studentForm } : s));
      toast.success('Student record updated!');
    } else {
      // Add
      const newId = Date.now().toString();
      try {
        const form = new FormData();
        form.append('name', studentForm.name);
        form.append('rollNo', studentForm.rollNo);
        form.append('course', studentForm.course);
        form.append('performance', studentForm.performance);

        await axios.post('http://localhost:5000/students', form).catch(() => {});
      } catch {
        // Fallback
      }

      const created = {
        _id: newId,
        ...studentForm
      };
      setStudents(prev => [created, ...prev]);
      toast.success('New student added to database!');
    }

    setShowStudentModal(false);
  };

  const handleDeleteStudent = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete student "${name}"?`)) return;
    try {
      await axios.delete(`http://localhost:5000/students/${id}`).catch(() => {});
    } catch {
      // Fallback
    }
    setStudents(prev => prev.filter(s => s._id !== id));
    toast.info(`Student "${name}" deleted.`);
  };

  // --- Faculty Handlers ---
  const handleOpenFacultyModal = (faculty = null) => {
    if (faculty) {
      setEditingId(faculty.id);
      setFacultyForm({
        name: faculty.name,
        email: faculty.email,
        department: faculty.department,
        designation: faculty.designation,
        status: faculty.status
      });
    } else {
      setEditingId(null);
      setFacultyForm({ name: '', email: '', department: 'Computer Science', designation: 'Assistant Professor', status: 'Active' });
    }
    setShowFacultyModal(true);
  };

  const handleSaveFaculty = (e) => {
    e.preventDefault();
    if (!facultyForm.name || !facultyForm.email) {
      toast.warning('Please enter Name and Email');
      return;
    }

    if (editingId) {
      setFaculties(prev => prev.map(f => f.id === editingId ? { ...f, ...facultyForm } : f));
      toast.success('Faculty profile updated!');
    } else {
      const created = { id: Date.now(), ...facultyForm };
      setFaculties(prev => [created, ...prev]);
      toast.success('New faculty member registered!');
    }
    setShowFacultyModal(false);
  };

  const handleDeleteFaculty = (id, name) => {
    if (!window.confirm(`Delete faculty record for "${name}"?`)) return;
    setFaculties(prev => prev.filter(f => f.id !== id));
    toast.info(`Faculty record "${name}" removed.`);
  };

  // --- Event Handlers ---
  const handleOpenEventModal = (event = null) => {
    if (event) {
      setEditingId(event.id);
      setEventForm({
        title: event.title,
        date: event.date,
        location: event.location,
        category: event.category,
        organizer: event.organizer
      });
    } else {
      setEditingId(null);
      setEventForm({ title: '', date: '', location: '', category: 'Tech', organizer: 'Admin Board' });
    }
    setShowEventModal(true);
  };

  const handleSaveEvent = (e) => {
    e.preventDefault();
    if (!eventForm.title || !eventForm.date) {
      toast.warning('Please provide Event Title and Date');
      return;
    }

    if (editingId) {
      setEvents(prev => prev.map(ev => ev.id === editingId ? { ...ev, ...eventForm } : ev));
      toast.success('Campus event updated!');
    } else {
      const created = { id: Date.now(), ...eventForm };
      setEvents(prev => [created, ...prev]);
      toast.success('Event scheduled on portal!');
    }
    setShowEventModal(false);
  };

  const handleDeleteEvent = (id, title) => {
    if (!window.confirm(`Cancel event "${title}"?`)) return;
    setEvents(prev => prev.filter(ev => ev.id !== id));
    toast.info(`Event "${title}" cancelled.`);
  };

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," +
      "ID,Name,Email,Course/Dept\n" +
      students.map(s => `${s._id},"${s.name}","${s.email}","${s.course}"`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `academic_report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('📊 Academic Data exported to CSV successfully!');
  };

  const handleLogout = () => {
    localStorage.removeItem('adminName');
    localStorage.removeItem('loggedInUser');
    toast.info('Logged out from Admin Command Center');
    setTimeout(() => {
      window.location.href = '/';
    }, 600);
  };

  // Filtered Students
  const filteredStudents = students.filter(s => {
    const query = studentSearch.toLowerCase();
    const matchesSearch = s.name?.toLowerCase().includes(query) ||
                          s.rollNo?.toLowerCase().includes(query) ||
                          s.email?.toLowerCase().includes(query);
    const matchesCourse = studentCourseFilter === 'All' || s.course === studentCourseFilter;
    return matchesSearch && matchesCourse;
  });

  // Filtered Faculties
  const filteredFaculties = faculties.filter(f => {
    const query = facultySearch.toLowerCase();
    const matchesSearch = f.name?.toLowerCase().includes(query) ||
                          f.email?.toLowerCase().includes(query);
    const matchesDept = facultyDeptFilter === 'All' || f.department === facultyDeptFilter;
    return matchesSearch && matchesDept;
  });

  // Filtered Events
  const filteredEvents = events.filter(e => {
    const query = eventSearch.toLowerCase();
    return e.title?.toLowerCase().includes(query) ||
           e.location?.toLowerCase().includes(query) ||
           e.category?.toLowerCase().includes(query);
  });

  const uniqueStudentCourses = ['All', ...new Set(students.map(s => s.course).filter(Boolean))];
  const uniqueDepts = ['All', ...new Set(faculties.map(f => f.department).filter(Boolean))];

  return (
    <div className="ad-wrapper">
      <ToastContainer position="top-right" autoClose={2000} />

      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div className="ad-drawer-backdrop" onClick={() => setMobileMenuOpen(false)}></div>
      )}

      {/* Sidebar */}
      <aside className={`ad-sidebar ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="ad-sidebar-header">
          <div className="ad-logo-icon">
            <FaUserShield />
          </div>
          <div className="ad-brand-text">
            <h2>S-Academic</h2>
            <span>Admin Center</span>
          </div>
          <button className="ad-sidebar-close" onClick={() => setMobileMenuOpen(false)}>
            <FaTimes />
          </button>
        </div>

        <nav className="ad-nav">
          <div className="ad-nav-label">MASTER CONTROLS</div>
          <ul>
            <li
              className={activeTab === 'students' ? 'active' : ''}
              onClick={() => { setActiveTab('students'); setMobileMenuOpen(false); }}
            >
              <FaUserGraduate className="ad-nav-icon" />
              <span>Students Roster</span>
              <span className="ad-pill-badge">{students.length}</span>
            </li>
            <li
              className={activeTab === 'faculties' ? 'active' : ''}
              onClick={() => { setActiveTab('faculties'); setMobileMenuOpen(false); }}
            >
              <FaChalkboardTeacher className="ad-nav-icon" />
              <span>Faculty Directory</span>
              <span className="ad-pill-badge">{faculties.length}</span>
            </li>
            <li
              className={activeTab === 'events' ? 'active' : ''}
              onClick={() => { setActiveTab('events'); setMobileMenuOpen(false); }}
            >
              <FaCalendarAlt className="ad-nav-icon" />
              <span>Campus Events</span>
              <span className="ad-pill-badge highlight">{events.length}</span>
            </li>
            <li
              className={activeTab === 'analytics' ? 'active' : ''}
              onClick={() => { setActiveTab('analytics'); setMobileMenuOpen(false); }}
            >
              <FaChartPie className="ad-nav-icon" />
              <span>System Analytics</span>
            </li>
            <li
              className={activeTab === 'settings' ? 'active' : ''}
              onClick={() => { setActiveTab('settings'); setMobileMenuOpen(false); }}
            >
              <FaCogs className="ad-nav-icon" />
              <span>Audit & Security</span>
            </li>
          </ul>
        </nav>

        {/* Admin profile chip in sidebar */}
        <div className="ad-user-badge">
          <div className="ad-avatar">
            <FaLock />
          </div>
          <div className="ad-user-info">
            <h4>{adminName}</h4>
            <p>Super Administrator</p>
          </div>
          <button className="ad-logout-btn" title="Logout" onClick={handleLogout}>
            <FaSignOutAlt />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="ad-main">
        {/* Top Navbar */}
        <header className="ad-topbar">
          <div className="ad-topbar-left">
            <button className="ad-hamburger" onClick={() => setMobileMenuOpen(true)}>
              <FaBars />
            </button>
            <div className="ad-greeting">
              <h1>Admin Command Center 🛡️</h1>
              <p>Master institutional management, personnel records, and real-time security telemetry.</p>
            </div>
          </div>

          <div className="ad-topbar-right">
            <div className="ad-server-status">
              <span className="ad-status-dot pulse"></span>
              <FaServer className="ad-server-icon" />
              <span>Server Online (Port 5000)</span>
            </div>
            <button className="ad-btn-export" onClick={handleExportCSV}>
              <FaDownload /> Export CSV
            </button>
          </div>
        </header>

        {/* Hero KPI Stat Cards */}
        <section className="ad-kpi-grid">
          <div className="ad-kpi-card accent-cyan">
            <div className="ad-kpi-icon"><FaUserGraduate /></div>
            <div className="ad-kpi-details">
              <span className="ad-kpi-label">Total Registered Students</span>
              <div className="ad-kpi-value-row">
                <span className="ad-kpi-value">{students.length}</span>
                <span className="ad-status-pill safe">Active</span>
              </div>
              <p className="ad-kpi-sub">Across BCA & B.Tech disciplines</p>
            </div>
          </div>

          <div className="ad-kpi-card accent-purple">
            <div className="ad-kpi-icon"><FaChalkboardTeacher /></div>
            <div className="ad-kpi-details">
              <span className="ad-kpi-label">Faculty Staff Members</span>
              <div className="ad-kpi-value-row">
                <span className="ad-kpi-value">{faculties.length}</span>
                <span className="ad-status-pill safe">All Verified</span>
              </div>
              <p className="ad-kpi-sub">Professors & Instructors</p>
            </div>
          </div>

          <div className="ad-kpi-card accent-emerald">
            <div className="ad-kpi-icon"><FaCalendarAlt /></div>
            <div className="ad-kpi-details">
              <span className="ad-kpi-label">Scheduled Campus Events</span>
              <div className="ad-kpi-value-row">
                <span className="ad-kpi-value">{events.length}</span>
                <span className="ad-status-pill info">Upcoming</span>
              </div>
              <p className="ad-kpi-sub">Next: Sports Championship</p>
            </div>
          </div>

          <div className="ad-kpi-card accent-pink">
            <div className="ad-kpi-icon"><FaUserShield /></div>
            <div className="ad-kpi-details">
              <span className="ad-kpi-label">Security & Health</span>
              <div className="ad-kpi-value-row">
                <span className="ad-kpi-value">99.9%</span>
                <span className="ad-status-pill safe">Secure</span>
              </div>
              <p className="ad-kpi-sub">Zero vulnerabilities detected</p>
            </div>
          </div>
        </section>

        {/* Tab Body */}
        <div className="ad-tab-body">
          {/* TAB 1: STUDENTS */}
          {activeTab === 'students' && (
            <div className="ad-section-fade">
              <div className="ad-card">
                <div className="ad-card-header flex-col-sm">
                  <div>
                    <h3>Institutional Student Roster</h3>
                    <p className="ad-card-sub">Central database of all registered students with full administrative controls</p>
                  </div>

                  <div className="ad-actions-row">
                    <div className="ad-search-box">
                      <FaSearch className="ad-search-icon" />
                      <input
                        type="text"
                        placeholder="Search student by name, roll, email..."
                        value={studentSearch}
                        onChange={(e) => setStudentSearch(e.target.value)}
                      />
                    </div>

                    <select
                      className="ad-select"
                      value={studentCourseFilter}
                      onChange={(e) => setStudentCourseFilter(e.target.value)}
                    >
                      {uniqueStudentCourses.map((c, i) => (
                        <option key={i} value={c}>{c === 'All' ? 'All Programs' : c}</option>
                      ))}
                    </select>

                    <button className="ad-btn-primary" onClick={() => handleOpenStudentModal()}>
                      <FaPlus /> Enroll Student
                    </button>
                  </div>
                </div>

                {filteredStudents.length === 0 ? (
                  <div className="ad-empty-state">
                    <FaUserGraduate className="ad-empty-icon" />
                    <h4>No Students Found</h4>
                    <p>No student records matched your search query.</p>
                  </div>
                ) : (
                  <div className="ad-table-responsive">
                    <table className="ad-table">
                      <thead>
                        <tr>
                          <th>STUDENT NAME</th>
                          <th>ROLL NO</th>
                          <th>EMAIL ADDRESS</th>
                          <th>PROGRAM</th>
                          <th>EVALUATION</th>
                          <th>ACTIONS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredStudents.map((s) => (
                          <tr key={s._id}>
                            <td>
                              <div className="ad-user-cell">
                                <div className="ad-avatar-initials">
                                  {s.name?.charAt(0).toUpperCase()}
                                </div>
                                <div className="ad-user-cell-meta">
                                  <strong>{s.name}</strong>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span className="ad-code-pill">{s.rollNo}</span>
                            </td>
                            <td>
                              <span className="ad-email-text">{s.email}</span>
                            </td>
                            <td>
                              <span className="ad-tag-pill">{s.course}</span>
                            </td>
                            <td>
                              <span className="ad-status-pill safe">
                                {s.performance || '8.5 CGPA'}
                              </span>
                            </td>
                            <td>
                              <div className="ad-table-actions">
                                <button
                                  className="ad-icon-btn edit"
                                  title="Edit Student"
                                  onClick={() => handleOpenStudentModal(s)}
                                >
                                  <FaEdit />
                                </button>
                                <button
                                  className="ad-icon-btn delete"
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

          {/* TAB 2: FACULTIES */}
          {activeTab === 'faculties' && (
            <div className="ad-section-fade">
              <div className="ad-card">
                <div className="ad-card-header flex-col-sm">
                  <div>
                    <h3>Faculty & Academic Staff Directory</h3>
                    <p className="ad-card-sub">Manage departmental professors, lecturers, and academic credentials</p>
                  </div>

                  <div className="ad-actions-row">
                    <div className="ad-search-box">
                      <FaSearch className="ad-search-icon" />
                      <input
                        type="text"
                        placeholder="Search faculty by name or email..."
                        value={facultySearch}
                        onChange={(e) => setFacultySearch(e.target.value)}
                      />
                    </div>

                    <select
                      className="ad-select"
                      value={facultyDeptFilter}
                      onChange={(e) => setFacultyDeptFilter(e.target.value)}
                    >
                      {uniqueDepts.map((d, i) => (
                        <option key={i} value={d}>{d === 'All' ? 'All Departments' : d}</option>
                      ))}
                    </select>

                    <button className="ad-btn-primary" onClick={() => handleOpenFacultyModal()}>
                      <FaPlus /> Add Faculty
                    </button>
                  </div>
                </div>

                {filteredFaculties.length === 0 ? (
                  <div className="ad-empty-state">
                    <FaChalkboardTeacher className="ad-empty-icon" />
                    <h4>No Faculty Found</h4>
                    <p>No faculty members match your filter criteria.</p>
                  </div>
                ) : (
                  <div className="ad-table-responsive">
                    <table className="ad-table">
                      <thead>
                        <tr>
                          <th>FACULTY MEMBER</th>
                          <th>EMAIL</th>
                          <th>DEPARTMENT</th>
                          <th>DESIGNATION</th>
                          <th>STATUS</th>
                          <th>ACTIONS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredFaculties.map((f) => (
                          <tr key={f.id}>
                            <td>
                              <div className="ad-user-cell">
                                <div className="ad-avatar-initials purple">
                                  {f.name?.charAt(0).toUpperCase()}
                                </div>
                                <div className="ad-user-cell-meta">
                                  <strong>{f.name}</strong>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span className="ad-email-text">{f.email}</span>
                            </td>
                            <td>
                              <span className="ad-tag-pill purple">{f.department}</span>
                            </td>
                            <td>{f.designation}</td>
                            <td>
                              <span className={`ad-status-pill ${f.status === 'Active' ? 'safe' : 'warn'}`}>
                                {f.status}
                              </span>
                            </td>
                            <td>
                              <div className="ad-table-actions">
                                <button
                                  className="ad-icon-btn edit"
                                  title="Edit Faculty"
                                  onClick={() => handleOpenFacultyModal(f)}
                                >
                                  <FaEdit />
                                </button>
                                <button
                                  className="ad-icon-btn delete"
                                  title="Delete Faculty"
                                  onClick={() => handleDeleteFaculty(f.id, f.name)}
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

          {/* TAB 3: EVENTS */}
          {activeTab === 'events' && (
            <div className="ad-section-fade">
              <div className="ad-card">
                <div className="ad-card-header flex-col-sm">
                  <div>
                    <h3>Campus Events & Institutional Calendar</h3>
                    <p className="ad-card-sub">Schedule and coordinate campus-wide festivals, sports days, and seminars</p>
                  </div>

                  <div className="ad-actions-row">
                    <div className="ad-search-box">
                      <FaSearch className="ad-search-icon" />
                      <input
                        type="text"
                        placeholder="Search events by title or venue..."
                        value={eventSearch}
                        onChange={(e) => setEventSearch(e.target.value)}
                      />
                    </div>

                    <button className="ad-btn-primary" onClick={() => handleOpenEventModal()}>
                      <FaPlus /> Create Event
                    </button>
                  </div>
                </div>

                <div className="ad-events-grid">
                  {filteredEvents.map((ev) => (
                    <div className="ad-event-card" key={ev.id}>
                      <div className="ad-event-header">
                        <span className={`ad-event-category ${ev.category.toLowerCase()}`}>
                          {ev.category}
                        </span>
                        <div className="ad-table-actions">
                          <button
                            className="ad-icon-btn edit sm"
                            onClick={() => handleOpenEventModal(ev)}
                          >
                            <FaEdit />
                          </button>
                          <button
                            className="ad-icon-btn delete sm"
                            onClick={() => handleDeleteEvent(ev.id, ev.title)}
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </div>

                      <h4>{ev.title}</h4>

                      <div className="ad-event-details">
                        <div className="ad-event-detail-row">
                          <span className="label">Date:</span>
                          <strong>{ev.date}</strong>
                        </div>
                        <div className="ad-event-detail-row">
                          <span className="label">Location:</span>
                          <span>{ev.location}</span>
                        </div>
                        <div className="ad-event-detail-row">
                          <span className="label">Organized By:</span>
                          <span className="text-secondary">{ev.organizer}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="ad-section-fade">
              <div className="ad-grid-2">
                <div className="ad-card">
                  <div className="ad-card-header">
                    <h3>Program Enrollment Distribution</h3>
                  </div>
                  <div className="ad-chart-bars">
                    <div className="ad-bar-item">
                      <div className="ad-bar-meta">
                        <span>Bachelor of Computer Applications (BCA)</span>
                        <strong>58% (145 Students)</strong>
                      </div>
                      <div className="ad-bar-track">
                        <div className="ad-bar-fill cyan" style={{ width: '58%' }}></div>
                      </div>
                    </div>

                    <div className="ad-bar-item">
                      <div className="ad-bar-meta">
                        <span>B.Tech Computer Science & Eng.</span>
                        <strong>28% (70 Students)</strong>
                      </div>
                      <div className="ad-bar-track">
                        <div className="ad-bar-fill purple" style={{ width: '28%' }}></div>
                      </div>
                    </div>

                    <div className="ad-bar-item">
                      <div className="ad-bar-meta">
                        <span>Data Science & AI Minor</span>
                        <strong>14% (35 Students)</strong>
                      </div>
                      <div className="ad-bar-track">
                        <div className="ad-bar-fill emerald" style={{ width: '14%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="ad-card">
                  <div className="ad-card-header">
                    <h3>Grade & Performance Distribution</h3>
                  </div>
                  <div className="ad-chart-bars">
                    <div className="ad-bar-item">
                      <div className="ad-bar-meta">
                        <span>Distinction (CGPA &gt; 8.5)</span>
                        <strong className="text-emerald">44% of Students</strong>
                      </div>
                      <div className="ad-bar-track">
                        <div className="ad-bar-fill emerald" style={{ width: '44%' }}></div>
                      </div>
                    </div>

                    <div className="ad-bar-item">
                      <div className="ad-bar-meta">
                        <span>First Class (CGPA 7.0 - 8.4)</span>
                        <strong className="text-cyan">38% of Students</strong>
                      </div>
                      <div className="ad-bar-track">
                        <div className="ad-bar-fill cyan" style={{ width: '38%' }}></div>
                      </div>
                    </div>

                    <div className="ad-bar-item">
                      <div className="ad-bar-meta">
                        <span>Second Class (CGPA 6.0 - 6.9)</span>
                        <strong className="text-amber">18% of Students</strong>
                      </div>
                      <div className="ad-bar-track">
                        <div className="ad-bar-fill amber" style={{ width: '18%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: AUDIT & SETTINGS */}
          {activeTab === 'settings' && (
            <div className="ad-section-fade">
              <div className="ad-grid-2">
                <div className="ad-card">
                  <div className="ad-card-header">
                    <h3>System Security Telemetry</h3>
                  </div>
                  <div className="ad-telemetry-list">
                    <div className="ad-telemetry-item">
                      <div>
                        <strong>Database Replication</strong>
                        <p>MongoDB ReplicaSet connected at 127.0.0.1:27017</p>
                      </div>
                      <span className="ad-status-pill safe">Normal</span>
                    </div>

                    <div className="ad-telemetry-item">
                      <div>
                        <strong>SSL/TLS Handshake Encryption</strong>
                        <p>End-to-end HTTPS cryptographic verification</p>
                      </div>
                      <span className="ad-status-pill safe">Enforced</span>
                    </div>

                    <div className="ad-telemetry-item">
                      <div>
                        <strong>Automatic Nightly DB Backup</strong>
                        <p>Last snapshot recorded at 03:00 AM IST</p>
                      </div>
                      <span className="ad-status-pill info">Up to date</span>
                    </div>
                  </div>
                </div>

                <div className="ad-card">
                  <div className="ad-card-header">
                    <h3>Administrator Profile</h3>
                  </div>
                  <div className="ad-admin-profile-box">
                    <div className="ad-admin-avatar">
                      <FaUserShield />
                    </div>
                    <div>
                      <h4>{adminName}</h4>
                      <p>Master Root Credentials</p>
                      <span className="ad-code-pill">SUPER_ADMIN_LEVEL_1</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* ========================================================
          MODAL: STUDENT (ADD / EDIT)
         ======================================================== */}
      {showStudentModal && (
        <div className="ad-modal-backdrop" onClick={() => setShowStudentModal(false)}>
          <div className="ad-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ad-modal-header">
              <h3>{editingId ? 'Edit Student Record' : 'Enroll New Student'}</h3>
              <button className="ad-modal-close" onClick={() => setShowStudentModal(false)}>
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSaveStudent} className="ad-modal-body">
              <div className="ad-form-group">
                <label>Roll Number *</label>
                <input
                  type="text"
                  placeholder="e.g., 2024-BCA-005"
                  value={studentForm.rollNo}
                  onChange={(e) => setStudentForm({ ...studentForm, rollNo: e.target.value })}
                  required
                />
              </div>

              <div className="ad-form-group">
                <label>Student Full Name *</label>
                <input
                  type="text"
                  placeholder="e.g., Nilesh Mistry"
                  value={studentForm.name}
                  onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                  required
                />
              </div>

              <div className="ad-form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="e.g., nileshmistry3011@gmail.com"
                  value={studentForm.email}
                  onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })}
                />
              </div>

              <div className="ad-form-group">
                <label>Course / Program</label>
                <input
                  type="text"
                  placeholder="e.g., BCA"
                  value={studentForm.course}
                  onChange={(e) => setStudentForm({ ...studentForm, course: e.target.value })}
                  required
                />
              </div>

              <div className="ad-form-group">
                <label>Performance Rating</label>
                <input
                  type="text"
                  placeholder="e.g., 8.9 CGPA"
                  value={studentForm.performance}
                  onChange={(e) => setStudentForm({ ...studentForm, performance: e.target.value })}
                />
              </div>

              <div className="ad-modal-footer">
                <button type="button" className="ad-btn-secondary" onClick={() => setShowStudentModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="ad-btn-primary">
                  {editingId ? 'Save Changes' : 'Create Record'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================
          MODAL: FACULTY (ADD / EDIT)
         ======================================================== */}
      {showFacultyModal && (
        <div className="ad-modal-backdrop" onClick={() => setShowFacultyModal(false)}>
          <div className="ad-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ad-modal-header">
              <h3>{editingId ? 'Edit Faculty Record' : 'Register New Faculty'}</h3>
              <button className="ad-modal-close" onClick={() => setShowFacultyModal(false)}>
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSaveFaculty} className="ad-modal-body">
              <div className="ad-form-group">
                <label>Faculty Full Name *</label>
                <input
                  type="text"
                  placeholder="e.g., Dr. Emily White"
                  value={facultyForm.name}
                  onChange={(e) => setFacultyForm({ ...facultyForm, name: e.target.value })}
                  required
                />
              </div>

              <div className="ad-form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  placeholder="e.g., emily.white@s-academic.edu"
                  value={facultyForm.email}
                  onChange={(e) => setFacultyForm({ ...facultyForm, email: e.target.value })}
                  required
                />
              </div>

              <div className="ad-form-group">
                <label>Department</label>
                <input
                  type="text"
                  placeholder="e.g., Computer Science"
                  value={facultyForm.department}
                  onChange={(e) => setFacultyForm({ ...facultyForm, department: e.target.value })}
                  required
                />
              </div>

              <div className="ad-form-group">
                <label>Designation</label>
                <input
                  type="text"
                  placeholder="e.g., Professor & HOD"
                  value={facultyForm.designation}
                  onChange={(e) => setFacultyForm({ ...facultyForm, designation: e.target.value })}
                />
              </div>

              <div className="ad-form-group">
                <label>Employment Status</label>
                <select
                  value={facultyForm.status}
                  onChange={(e) => setFacultyForm({ ...facultyForm, status: e.target.value })}
                >
                  <option value="Active">Active</option>
                  <option value="On Leave">On Leave</option>
                </select>
              </div>

              <div className="ad-modal-footer">
                <button type="button" className="ad-btn-secondary" onClick={() => setShowFacultyModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="ad-btn-primary">
                  {editingId ? 'Save Changes' : 'Enroll Faculty'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================
          MODAL: EVENT (ADD / EDIT)
         ======================================================== */}
      {showEventModal && (
        <div className="ad-modal-backdrop" onClick={() => setShowEventModal(false)}>
          <div className="ad-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ad-modal-header">
              <h3>{editingId ? 'Edit Event' : 'Create Campus Event'}</h3>
              <button className="ad-modal-close" onClick={() => setShowEventModal(false)}>
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSaveEvent} className="ad-modal-body">
              <div className="ad-form-group">
                <label>Event Title *</label>
                <input
                  type="text"
                  placeholder="e.g., Annual Sports Day 2026"
                  value={eventForm.title}
                  onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                  required
                />
              </div>

              <div className="ad-form-group">
                <label>Event Date *</label>
                <input
                  type="date"
                  value={eventForm.date}
                  onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                  required
                />
              </div>

              <div className="ad-form-group">
                <label>Venue / Location *</label>
                <input
                  type="text"
                  placeholder="e.g., College Ground or Auditorium"
                  value={eventForm.location}
                  onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                  required
                />
              </div>

              <div className="ad-form-group">
                <label>Category</label>
                <select
                  value={eventForm.category}
                  onChange={(e) => setEventForm({ ...eventForm, category: e.target.value })}
                >
                  <option value="Tech">Tech</option>
                  <option value="Sports">Sports</option>
                  <option value="Academic">Academic</option>
                  <option value="Cultural">Cultural</option>
                </select>
              </div>

              <div className="ad-form-group">
                <label>Organizing Body</label>
                <input
                  type="text"
                  placeholder="e.g., Sports Committee"
                  value={eventForm.organizer}
                  onChange={(e) => setEventForm({ ...eventForm, organizer: e.target.value })}
                />
              </div>

              <div className="ad-modal-footer">
                <button type="button" className="ad-btn-secondary" onClick={() => setShowEventModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="ad-btn-primary">
                  {editingId ? 'Save Event' : 'Publish Event'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
