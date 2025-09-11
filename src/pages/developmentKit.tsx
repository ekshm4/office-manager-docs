export default function DevTips() {
  return (
    <div className="p-10 w-full h-full overflow-y-auto mx-auto text-black bg-white">
      <div className="mx-auto bg-white p-10">
        <h1 className="text-4xl font-bold mb-6">Office Manager - Development Tips</h1>
        <p className="mb-8 text-lg">
          Useful tips for running, managing, and testing your <strong>Office Manager</strong> application.
        </p>

        {/* Using Different Ports */}
        <h2 className="text-2xl font-semibold mb-4">Using Different Ports</h2>
        <p className="mb-4">
          If ports <code>5000</code> or <code>5173</code> are already in use, you can run your backend and frontend on different ports:
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-2">Backend (server directory)</h3>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
          PORT=3001 npm run devStart
        </pre>

        <h3 className="text-xl font-semibold mt-6 mb-2">Frontend (client directory)</h3>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
          npm run dev -- --port 3002
        </pre>

        {/* Database Management */}
        <h2 className="text-2xl font-semibold mb-4">Database Management</h2>
        <p className="mb-4">View and manage your application data:</p>

        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`# Connect to database
mysql -u office_user -p office_manager

# List tables
SHOW TABLES;

# View users
SELECT * FROM users;

# View tasks with assignees and team names
SELECT t.*, u.name as assignee, tm.name as team
FROM tasks t
LEFT JOIN users u ON t.assignee_id = u.id
LEFT JOIN teams tm ON t.team_id = tm.id;`}
        </pre>

        {/* API Testing */}
        <h2 className="text-2xl font-semibold mb-4">API Testing</h2>
        <p className="mb-4">Test your backend API endpoints using <code>curl</code>:</p>

        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`# Get all tasks
curl http://localhost:5000/api/getTasks

# Get all teams
curl http://localhost:5000/api/teams

# Create a new task
curl -X POST http://localhost:5000/api/postTasks \\
  -H "Content-Type: application/json" \\
  -d '{"title":"Test Task","description":"Testing API","assignedemployee_name":"Alice Johnson","team_name":"Frontend Team","priority":"medium","status":"todo","dueDate":"2025-10-01"}'`}
        </pre>

        <h2 className="text-2xl font-semibold mb-4">Next Steps</h2>
        <ul className="list-disc list-inside ml-6 space-y-2">
          <li>Try changing ports if conflicts occur.</li>
          <li>Query the database to verify your tables and data.</li>
          <li>Test API endpoints before integrating frontend features.</li>
          <li>Combine this with your <strong>Quick Start Guide</strong> workflow for smooth development.</li>
        </ul>
      </div>
    </div>
  );
}

