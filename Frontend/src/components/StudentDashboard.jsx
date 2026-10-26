import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  FaGraduationCap,
  FaCalendarCheck,
  FaClipboardList,
  FaBell,
  FaClock,
  FaSignOutAlt,
  FaSearch,
  FaUser,
  FaBookOpen,
  FaAward,
  FaCheckCircle,
  FaTimesCircle,
  FaDownload,
  FaPlay,
  FaPause,
  FaRedo,
  FaLightbulb,
  FaBars,
  FaTimes,
  FaExclamationTriangle
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import './StudentDashboard.css';

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('academic');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const username = localStorage.getItem('username') || 'Student';

  const [students, setStudents] = useState([]);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [loadingStudents, setLoadingStudents] = useState(true);
  const [loadingAttendance, setLoadingAttendance] = useState(true);

  // Search & Filters
  const [attendanceSearch, setAttendanceSearch] = useState('');
  const [selectedCourseFilter, setSelectedCourseFilter] = useState('All');
  const [notificationFilter, setNotificationFilter] = useState('all');

  // Pomodoro Focus Timer State
  const [focusTime, setFocusTime] = useState(25 * 60); // 25 minutes
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerMode, setTimerMode] = useState('focus'); // 'focus' or 'break'

  // Daily tips
  const [activeTipIndex, setActiveTipIndex] = useState(0);

  const studyTips = [
    { title: "24-Hour Rule", text: "Review your class notes within 24 hours of the lecture to boost retention by 60%." },
    { title: "Pomodoro Focus", text: "Study for 25 minutes with zero distractions, then take a 5-minute rejuvenating break." },
    { title: "Active Recall", text: "Test yourself on concepts before re-reading notes. Testing builds stronger neural pathways." },
    { title: "Feynman Technique", text: "Explain difficult topics in simple words as if you are teaching an 8-year-old." },
    { title: "Sleep & Memory", text: "Sleep consolidates short-term knowledge into long-term memory. Aim for 7-8 hours nightly." },
    { title: "Hydration & Energy", text: "Drinking a glass of water every hour improves focus and prevents study fatigue." }
  ];

  const notificationsList = [
    { id: 1, type: 'academic', title: 'Data Structures Assignment #3 Released', desc: 'Binary Search Tree lab assignment submitted on the portal. Due Aug 15.', date: 'Today, 10:30 AM', unread: true },
    { id: 2, type: 'event', title: 'Annual Tech Summit 2026 Announced', desc: 'Keynote speakers from top tech firms, coding hackathon, and cash prizes.', date: 'Yesterday', unread: true },
    { id: 3, type: 'exam', title: 'Mid-Term Exam Schedule Published', desc: 'Check the Exams tab for your room allocation and seat numbers.', date: '3 days ago', unread: false },
    { id: 4, type: 'general', title: 'Library Hours Extended for Finals', desc: 'Central library will remain open 24/7 till exam week concludes.', date: '1 week ago', unread: false }
  ];

  const examSchedules = [
    { course: 'Data Structures & Algorithms', code: 'CS-401', date: '2026-08-10', time: '09:30 AM - 12:30 PM', room: 'Hall A-201', seat: 'S-42', status: 'Upcoming' },
    { course: 'Calculus & Linear Algebra', code: 'MA-202', date: '2026-08-14', time: '02:00 PM - 05:00 PM', room: 'Hall B-105', seat: 'S-19', status: 'Upcoming' },
    { course: 'Web Development Frameworks', code: 'CS-405', date: '2026-08-18', time: '09:30 AM - 12:30 PM', room: 'Lab 3-North', seat: 'PC-12', status: 'Upcoming' },
    { course: 'Database Management Systems', code: 'CS-302', date: '2026-08-22', time: '02:00 PM - 05:00 PM', room: 'Hall C-102', seat: 'S-08', status: 'Upcoming' }
  ];

  const courseGrades = [
    { name: 'Data Structures & Algorithms', code: 'CS-401', credits: 4, grade: 'A', score: '91%', faculty: 'Dr. Emily White' },
    { name: 'Web Development Frameworks', code: 'CS-405', credits: 4, grade: 'A-', score: '88%', faculty: 'Prof. David Green' },
    { name: 'Calculus & Linear Algebra', code: 'MA-202', credits: 3, grade: 'B+', score: '79%', faculty: 'Dr. Robert King' },
    { name: 'Database Management Systems', code: 'CS-302', credits: 4, grade: 'A', score: '93%', faculty: 'Dr. Sarah Connor' }
  ];

  // Fetch real-time data from backend
  useEffect(() => {
    axios.get('http://localhost:5000/students')
      .then(res => setStudents(res.data))
      .catch(() => console.log('Offline or mock students'))
      .finally(() => setLoadingStudents(false));

    axios.get('http://localhost:5000/attendance')
      .then(res => setAttendanceRecords(res.data))
      .catch(() => console.log('Offline or mock attendance'))
      .finally(() => setLoadingAttendance(false));
  }, []);

  // Pomodoro countdown timer
  useEffect(() => {
    let interval = null;
    if (isTimerRunning && focusTime > 0) {
      interval = setInterval(() => {
        setFocusTime(prev => prev - 1);
      }, 1000);
    } else if (focusTime === 0) {
      clearInterval(interval);
      setIsTimerRunning(false);
      if (timerMode === 'focus') {
        toast.success('🎉 Great focus session! Time for a 5-minute break.');
        setTimerMode('break');
        setFocusTime(5 * 60);
      } else {
        toast.info('⏰ Break finished! Ready to focus again?');
        setTimerMode('focus');
        setFocusTime(25 * 60);
      }
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, focusTime, timerMode]);

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleResetTimer = (mode = 'focus') => {
    setIsTimerRunning(false);
    setTimerMode(mode);
    setFocusTime(mode === 'focus' ? 25 * 60 : 5 * 60);
  };

  // Filter student data matching current logged-in student
  const myAttendance = attendanceRecords.filter(
    r => r.name?.toLowerCase() === username?.toLowerCase()
  );

  const myProfile = students.find(
    s => s.name?.toLowerCase() === username?.toLowerCase()
  );

  // Filtered attendance for table
  const filteredAttendance = myAttendance.filter(r => {
    const matchesSearch = r.course?.toLowerCase().includes(attendanceSearch.toLowerCase()) ||
                          r.status?.toLowerCase().includes(attendanceSearch.toLowerCase());
    const matchesCourse = selectedCourseFilter === 'All' || r.course === selectedCourseFilter;
    return matchesSearch && matchesCourse;
  });

  const presentCount = myAttendance.filter(r => r.status === 'Present').length;
  const absentCount = myAttendance.filter(r => r.status === 'Absent').length;
  const totalClasses = myAttendance.length;
  const attendanceRate = totalClasses > 0 ? ((presentCount / totalClasses) * 100).toFixed(1) : '85.0';

  const handleLogout = () => {
    localStorage.removeItem('username');
    localStorage.removeItem('loggedInUser');
    toast.info('Logged out successfully');
    setTimeout(() => {
      window.location.href = '/';
    }, 600);
  };

  const handleDownloadHallTicket = () => {
    toast.success(`📄 Hall Ticket for ${username} downloaded successfully!`);
  };

  // Unique list of courses from attendance
  const uniqueCourses = ['All', ...new Set(myAttendance.map(r => r.course).filter(Boolean))];

  return (
    <div className="sd-wrapper">
      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div className="sd-drawer-backdrop" onClick={() => setMobileMenuOpen(false)}></div>
      )}

      {/* Sidebar */}
      <aside className={`sd-sidebar ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="sd-sidebar-header">
          <div className="sd-logo-icon">
            <FaGraduationCap />
          </div>
          <div className="sd-brand-text">
            <h2>S-Academic</h2>
            <span>Student Portal</span>
          </div>
          <button className="sd-sidebar-close" onClick={() => setMobileMenuOpen(false)}>
            <FaTimes />
          </button>
        </div>

        <nav className="sd-nav">
          <div className="sd-nav-label">MAIN MENU</div>
          <ul>
            <li
              className={activeTab === 'academic' ? 'active' : ''}
              onClick={() => { setActiveTab('academic'); setMobileMenuOpen(false); }}
            >
              <FaGraduationCap className="sd-nav-icon" />
              <span>Academic Performance</span>
            </li>
            <li
              className={activeTab === 'attendance' ? 'active' : ''}
              onClick={() => { setActiveTab('attendance'); setMobileMenuOpen(false); }}
            >
              <FaCalendarCheck className="sd-nav-icon" />
              <span>Attendance Tracker</span>
              {myAttendance.length > 0 && <span className="sd-pill-badge">{attendanceRate}%</span>}
            </li>
            <li
              className={activeTab === 'exam' ? 'active' : ''}
              onClick={() => { setActiveTab('exam'); setMobileMenuOpen(false); }}
            >
              <FaClipboardList className="sd-nav-icon" />
              <span>Exams & Hall Ticket</span>
              <span className="sd-pill-badge highlight">2</span>
            </li>
            <li
              className={activeTab === 'notifications' ? 'active' : ''}
              onClick={() => { setActiveTab('notifications'); setMobileMenuOpen(false); }}
            >
              <FaBell className="sd-nav-icon" />
              <span>Announcements</span>
              <span className="sd-dot-badge"></span>
            </li>
            <li
              className={activeTab === 'focus' ? 'active' : ''}
              onClick={() => { setActiveTab('focus'); setMobileMenuOpen(false); }}
            >
              <FaClock className="sd-nav-icon" />
              <span>Focus & Study Hub</span>
            </li>
          </ul>
        </nav>

        {/* User Mini Profile in Sidebar */}
        <div className="sd-user-badge">
          <div className="sd-avatar">
            {myProfile?.image ? (
              <img src={`http://localhost:5000/uploads/${myProfile.image}`} alt="avatar" />
            ) : (
              <span>{username.charAt(0).toUpperCase()}</span>
            )}
          </div>
          <div className="sd-user-info">
            <h4>{username}</h4>
            <p>{myProfile?.course || 'Undergraduate'}</p>
          </div>
          <button className="sd-logout-btn" title="Logout" onClick={handleLogout}>
            <FaSignOutAlt />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="sd-main">
        {/* Top Navbar */}
        <header className="sd-topbar">
          <div className="sd-topbar-left">
            <button className="sd-hamburger" onClick={() => setMobileMenuOpen(true)}>
              <FaBars />
            </button>
            <div className="sd-greeting">
              <h1>Welcome back, <span className="sd-highlight-name">{username}</span> 👋</h1>
              <p>Keep up the great work! Here is an overview of your academic records.</p>
            </div>
          </div>

          <div className="sd-topbar-right">
            <div className="sd-date-chip">
              <FaCalendarCheck />
              <span>{new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <div className="sd-badge-tag">Semester 4 • Regular</div>
          </div>
        </header>

        {/* Hero KPI Stat Cards */}
        <section className="sd-kpi-grid">
          <div className="sd-kpi-card accent-blue">
            <div className="sd-kpi-icon"><FaCalendarCheck /></div>
            <div className="sd-kpi-details">
              <span className="sd-kpi-label">Attendance Rate</span>
              <div className="sd-kpi-value-row">
                <span className="sd-kpi-value">{attendanceRate}%</span>
                <span className={`sd-status-pill ${Number(attendanceRate) >= 75 ? 'safe' : 'warn'}`}>
                  {Number(attendanceRate) >= 75 ? 'Safe (>75%)' : 'Needs Attention'}
                </span>
              </div>
              <div className="sd-progress-bar">
                <div className="sd-progress-fill" style={{ width: `${Math.min(Number(attendanceRate), 100)}%` }}></div>
              </div>
            </div>
          </div>

          <div className="sd-kpi-card accent-purple">
            <div className="sd-kpi-icon"><FaAward /></div>
            <div className="sd-kpi-details">
              <span className="sd-kpi-label">Current CGPA</span>
              <div className="sd-kpi-value-row">
                <span className="sd-kpi-value">{myProfile?.performance || '8.65'}</span>
                <span className="sd-status-pill safe">Top 10% Rank</span>
              </div>
              <p className="sd-kpi-sub">Grade: Distinction / First Class</p>
            </div>
          </div>

          <div className="sd-kpi-card accent-teal">
            <div className="sd-kpi-icon"><FaBookOpen /></div>
            <div className="sd-kpi-details">
              <span className="sd-kpi-label">Enrolled Courses</span>
              <div className="sd-kpi-value-row">
                <span className="sd-kpi-value">4 Subjects</span>
                <span className="sd-status-pill info">15 Credits</span>
              </div>
              <p className="sd-kpi-sub">All course labs verified</p>
            </div>
          </div>

          <div className="sd-kpi-card accent-amber">
            <div className="sd-kpi-icon"><FaClock /></div>
            <div className="sd-kpi-details">
              <span className="sd-kpi-label">Next Final Exam</span>
              <div className="sd-kpi-value-row">
                <span className="sd-kpi-value">Aug 10</span>
                <span className="sd-status-pill warn">In 14 Days</span>
              </div>
              <p className="sd-kpi-sub">Data Structures (Hall A-201)</p>
            </div>
          </div>
        </section>

        {/* Dynamic Tab Content */}
        <div className="sd-tab-body">
          {/* TAB 1: ACADEMIC */}
          {activeTab === 'academic' && (
            <div className="sd-section-fade">
              <div className="sd-grid-2">
                {/* Profile Card */}
                <div className="sd-card sd-profile-card">
                  <div className="sd-card-header">
                    <h3>Student Profile Details</h3>
                    <span className="sd-status-pill safe">Verified Student</span>
                  </div>

                  {loadingStudents ? (
                    <div className="sd-loader-box"><div className="sd-spinner"></div> Loading profile...</div>
                  ) : myProfile ? (
                    <div className="sd-profile-layout">
                      <div className="sd-profile-photo-wrap">
                        {myProfile.image ? (
                          <img
                            src={`http://localhost:5000/uploads/${myProfile.image}`}
                            alt="Student Avatar"
                            className="sd-profile-large-img"
                          />
                        ) : (
                          <div className="sd-profile-placeholder">
                            {myProfile.name?.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <span className="sd-verified-tag">✓ Active</span>
                      </div>

                      <div className="sd-profile-fields">
                        <div className="sd-field-item">
                          <label>Full Name</label>
                          <p>{myProfile.name}</p>
                        </div>
                        <div className="sd-field-item">
                          <label>Roll Number</label>
                          <p className="sd-code-text">{myProfile.rollNo}</p>
                        </div>
                        <div className="sd-field-item">
                          <label>Program / Course</label>
                          <p>{myProfile.course}</p>
                        </div>
                        <div className="sd-field-item">
                          <label>Overall Evaluation</label>
                          <p className="sd-highlight-grade">{myProfile.performance}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="sd-notice-box">
                      <FaExclamationTriangle className="sd-notice-icon" />
                      <div>
                        <h4>Profile Registration Pending</h4>
                        <p>Faculty has not yet assigned a dedicated profile to "{username}". Please request your faculty advisor or check with the administrator.</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Quick Quick Study Tip Widget */}
                <div className="sd-card sd-study-widget">
                  <div className="sd-card-header">
                    <h3>💡 Quick Study Tip of the Day</h3>
                    <button
                      className="sd-btn-secondary"
                      onClick={() => setActiveTipIndex((activeTipIndex + 1) % studyTips.length)}
                    >
                      Next Tip →
                    </button>
                  </div>
                  <div className="sd-tip-container">
                    <div className="sd-tip-badge">{studyTips[activeTipIndex].title}</div>
                    <p className="sd-tip-text">"{studyTips[activeTipIndex].text}"</p>
                    <div className="sd-tip-dots">
                      {studyTips.map((_, i) => (
                        <span
                          key={i}
                          className={`sd-dot ${i === activeTipIndex ? 'active' : ''}`}
                          onClick={() => setActiveTipIndex(i)}
                        ></span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Course Performance Breakdown */}
              <div className="sd-card" style={{ marginTop: '24px' }}>
                <div className="sd-card-header">
                  <div>
                    <h3>Current Semester Courses & Progress</h3>
                    <p className="sd-card-sub">Semester 4 • Continuous Evaluation and Internal Assessments</p>
                  </div>
                </div>

                <div className="sd-course-grid">
                  {courseGrades.map((course, idx) => (
                    <div className="sd-course-card" key={idx}>
                      <div className="sd-course-top">
                        <span className="sd-course-code">{course.code}</span>
                        <span className="sd-grade-pill">{course.grade}</span>
                      </div>
                      <h4>{course.name}</h4>
                      <p className="sd-faculty-name">Instructor: {course.faculty}</p>
                      <div className="sd-course-footer">
                        <span>Credits: {course.credits}</span>
                        <span className="sd-score-pct">Score: {course.score}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ATTENDANCE */}
          {activeTab === 'attendance' && (
            <div className="sd-section-fade">
              <div className="sd-card">
                <div className="sd-card-header flex-col-sm">
                  <div>
                    <h3>Personal Attendance Records</h3>
                    <p className="sd-card-sub">Real-time attendance logs entered by your course instructors</p>
                  </div>

                  <div className="sd-filter-controls">
                    <div className="sd-search-box">
                      <FaSearch className="sd-search-icon" />
                      <input
                        type="text"
                        placeholder="Search course or status..."
                        value={attendanceSearch}
                        onChange={(e) => setAttendanceSearch(e.target.value)}
                      />
                    </div>

                    <select
                      className="sd-select"
                      value={selectedCourseFilter}
                      onChange={(e) => setSelectedCourseFilter(e.target.value)}
                    >
                      {uniqueCourses.map((c, i) => (
                        <option key={i} value={c}>{c === 'All' ? 'All Courses' : c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Attendance Summary Bar */}
                <div className="sd-attendance-summary-bar">
                  <div className="sd-att-stat">
                    <span>Total Lectures</span>
                    <strong>{totalClasses}</strong>
                  </div>
                  <div className="sd-att-stat">
                    <span>Attended (Present)</span>
                    <strong className="text-emerald">{presentCount}</strong>
                  </div>
                  <div className="sd-att-stat">
                    <span>Missed (Absent)</span>
                    <strong className="text-rose">{absentCount}</strong>
                  </div>
                  <div className="sd-att-stat">
                    <span>Percentage</span>
                    <strong className={Number(attendanceRate) >= 75 ? 'text-emerald' : 'text-rose'}>
                      {attendanceRate}%
                    </strong>
                  </div>
                </div>

                {loadingAttendance ? (
                  <div className="sd-loader-box"><div className="sd-spinner"></div> Loading attendance history...</div>
                ) : filteredAttendance.length === 0 ? (
                  <div className="sd-empty-state">
                    <FaClipboardList className="sd-empty-icon" />
                    <h4>No Attendance Records Found</h4>
                    <p>
                      {myAttendance.length === 0
                        ? `No attendance entries have been tagged under "${username}" yet.`
                        : 'No records matched your search filter.'}
                    </p>
                  </div>
                ) : (
                  <div className="sd-table-responsive">
                    <table className="sd-table">
                      <thead>
                        <tr>
                          <th>COURSE NAME</th>
                          <th>LECTURE DATE</th>
                          <th>STATUS</th>
                          <th>VERIFICATION</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredAttendance.map((rec) => (
                          <tr key={rec._id}>
                            <td>
                              <div className="sd-table-course">
                                <FaBookOpen className="sd-table-icon" />
                                <strong>{rec.course}</strong>
                              </div>
                            </td>
                            <td>
                              {rec.date ? new Date(rec.date).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric'
                              }) : 'Recent'}
                            </td>
                            <td>
                              <span className={`sd-status-pill ${rec.status?.toLowerCase() === 'present' ? 'safe' : 'warn'}`}>
                                {rec.status === 'Present' ? <FaCheckCircle /> : <FaTimesCircle />}
                                {rec.status}
                              </span>
                            </td>
                            <td>
                              <span className="sd-verified-badge">Official Record</span>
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

          {/* TAB 3: EXAMS */}
          {activeTab === 'exam' && (
            <div className="sd-section-fade">
              <div className="sd-card">
                <div className="sd-card-header flex-col-sm">
                  <div>
                    <h3>Semester 4 Examination Schedule</h3>
                    <p className="sd-card-sub">Review timetable, venue allocations, and download your official admit card</p>
                  </div>
                  <button className="sd-btn-primary" onClick={handleDownloadHallTicket}>
                    <FaDownload /> Download Admit Card (PDF)
                  </button>
                </div>

                <div className="sd-exam-grid">
                  {examSchedules.map((exam, i) => (
                    <div className="sd-exam-card" key={i}>
                      <div className="sd-exam-header">
                        <span className="sd-exam-code">{exam.code}</span>
                        <span className="sd-status-pill safe">{exam.status}</span>
                      </div>
                      <h4>{exam.course}</h4>

                      <div className="sd-exam-details-list">
                        <div className="sd-exam-detail-row">
                          <span className="label">Date:</span>
                          <strong>{exam.date}</strong>
                        </div>
                        <div className="sd-exam-detail-row">
                          <span className="label">Time:</span>
                          <span>{exam.time}</span>
                        </div>
                        <div className="sd-exam-detail-row">
                          <span className="label">Examination Hall:</span>
                          <span className="sd-room-badge">{exam.room}</span>
                        </div>
                        <div className="sd-exam-detail-row">
                          <span className="label">Allocated Seat:</span>
                          <strong className="text-emerald">{exam.seat}</strong>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="sd-exam-guidelines">
                  <h4>📌 Candidate Instructions</h4>
                  <ul>
                    <li>Mandatory to carry your printed Student Admit Card and College ID card.</li>
                    <li>Entry into the exam hall will close exactly 15 minutes prior to the start time.</li>
                    <li>Electronic devices, smartwatches, and programmable calculators are strictly prohibited.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: NOTIFICATIONS */}
          {activeTab === 'notifications' && (
            <div className="sd-section-fade">
              <div className="sd-card">
                <div className="sd-card-header flex-col-sm">
                  <div>
                    <h3>Campus Announcements & Alerts</h3>
                    <p className="sd-card-sub">Stay informed with real-time academic updates and collegiate notices</p>
                  </div>

                  <div className="sd-pill-filters">
                    {['all', 'academic', 'event', 'exam', 'general'].map((cat) => (
                      <button
                        key={cat}
                        className={`sd-filter-btn ${notificationFilter === cat ? 'active' : ''}`}
                        onClick={() => setNotificationFilter(cat)}
                      >
                        {cat.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sd-notif-feed">
                  {notificationsList
                    .filter(n => notificationFilter === 'all' || n.type === notificationFilter)
                    .map((item) => (
                      <div className={`sd-notif-item ${item.unread ? 'unread' : ''}`} key={item.id}>
                        <div className="sd-notif-left">
                          <div className={`sd-notif-icon-box ${item.type}`}>
                            <FaBell />
                          </div>
                        </div>
                        <div className="sd-notif-content">
                          <div className="sd-notif-top">
                            <h4>{item.title}</h4>
                            <span className="sd-notif-time">{item.date}</span>
                          </div>
                          <p>{item.desc}</p>
                          <span className={`sd-badge-tag sm ${item.type}`}>{item.type.toUpperCase()}</span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: FOCUS & STUDY HUB */}
          {activeTab === 'focus' && (
            <div className="sd-section-fade">
              <div className="sd-grid-2">
                {/* Pomodoro Timer */}
                <div className="sd-card sd-pomodoro-card">
                  <div className="sd-card-header">
                    <h3>⏱ Pomodoro Focus Timer</h3>
                    <span className="sd-status-pill info">
                      {timerMode === 'focus' ? '🎯 Deep Work Mode' : '☕ Recharge Break'}
                    </span>
                  </div>

                  <div className="sd-timer-circle-container">
                    <div className={`sd-timer-display ${isTimerRunning ? 'pulse' : ''}`}>
                      <span className="sd-time-digits">{formatTimer(focusTime)}</span>
                      <span className="sd-timer-caption">
                        {timerMode === 'focus' ? 'Stay focused on your task' : 'Take deep breaths & relax'}
                      </span>
                    </div>
                  </div>

                  <div className="sd-timer-actions">
                    <button
                      className={`sd-btn-circle primary ${isTimerRunning ? 'pause' : 'play'}`}
                      onClick={() => setIsTimerRunning(!isTimerRunning)}
                    >
                      {isTimerRunning ? <FaPause /> : <FaPlay />}
                      <span>{isTimerRunning ? 'Pause' : 'Start Focus'}</span>
                    </button>

                    <button
                      className="sd-btn-circle secondary"
                      onClick={() => handleResetTimer(timerMode)}
                    >
                      <FaRedo />
                      <span>Reset</span>
                    </button>

                    <button
                      className="sd-btn-circle secondary"
                      onClick={() => handleResetTimer(timerMode === 'focus' ? 'break' : 'focus')}
                    >
                      <FaClock />
                      <span>{timerMode === 'focus' ? 'Switch to Break' : 'Switch to Focus'}</span>
                    </button>
                  </div>
                </div>

                {/* Study Library & Tips */}
                <div className="sd-card">
                  <div className="sd-card-header">
                    <h3>📚 Evidence-Based Study Strategies</h3>
                    <FaLightbulb className="text-amber" />
                  </div>

                  <div className="sd-tips-scroll-list">
                    {studyTips.map((tip, idx) => (
                      <div className="sd-study-tip-item" key={idx}>
                        <div className="sd-tip-num">0{idx + 1}</div>
                        <div>
                          <strong>{tip.title}</strong>
                          <p>{tip.text}</p>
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
    </div>
  );
};

export default StudentDashboard;
