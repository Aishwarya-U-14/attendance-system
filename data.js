export const mockData = {
  students: [
    { id: 1, name: "Rahul Sharma", attendance: 68, engagement: 72, subjects: [
      { name: "Data Structures", attendance: 70 },
      { name: "DBMS", attendance: 65 },
      { name: "Computer Networks", attendance: 69 }
    ]},
    { id: 2, name: "Anjali Gupta", attendance: 85, engagement: 88, subjects: [
      { name: "Data Structures", attendance: 88 },
      { name: "DBMS", attendance: 82 },
      { name: "Computer Networks", attendance: 85 }
    ]},
    { id: 3, name: "Vikram Singh", attendance: 72, engagement: 65, subjects: [
      { name: "Data Structures", attendance: 75 },
      { name: "DBMS", attendance: 70 },
      { name: "Computer Networks", attendance: 71 }
    ]},
    { id: 4, name: "Sneha Patel", attendance: 92, engagement: 95, subjects: [
      { name: "Data Structures", attendance: 90 },
      { name: "DBMS", attendance: 94 },
      { name: "Computer Networks", attendance: 92 }
    ]},
    { id: 5, name: "Rohan Varma", attendance: 64, engagement: 58, subjects: [
      { name: "Data Structures", attendance: 60 },
      { name: "DBMS", attendance: 68 },
      { name: "Computer Networks", attendance: 64 }
    ]}
  ],
  notifications: [
    { id: 1, role: "student", message: "You missed 2 classes this week.", type: "warning" },
    { id: 2, role: "student", message: "Your attendance may fall below 75%", type: "danger", aiMessage: true },
    { id: 3, role: "teacher", message: "3 students below 75% attendance.", type: "danger" },
    { id: 4, role: "parent", message: "Your child's attendance is below the required 75%.", type: "warning" }
  ],
  classOverview: {
    totalStudents: 45,
    averageAttendance: 78,
    alerts: 3
  }
};
