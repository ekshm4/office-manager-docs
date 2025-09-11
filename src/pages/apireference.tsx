export default function ApiRef() {
  return (
    <div className="p-10 w-full h-full overflow-y-auto mx-auto text-black bg-white">
      <div className="mx-auto bg-white p-10">
        <h1 className="text-4xl font-bold mb-6">Office Manager - API Reference</h1>
        <p className="mb-8 text-lg">
          Comprehensive guide to all API endpoints, request/response formats, and real-time events.
        </p>

        {/* Base URL & Authentication */}
        <h2 className="text-2xl font-semibold mb-4">Base URL</h2>
        <p className="mb-8"><code>http://localhost:5000/api</code></p>

        <h2 className="text-2xl font-semibold mb-4">Authentication</h2>
        <p className="mb-8">
          Currently, authentication is not required for development. In production, implement JWT tokens or session-based authentication.
        </p>

        {/* Task Management Endpoints */}
        <h2 className="text-2xl font-semibold mb-4">Task Management Endpoints</h2>

        <h3 className="text-xl font-semibold mt-6 mb-2">Get All Tasks</h3>
        <p className="mb-2"><strong>GET /getTasks</strong></p>
        <p className="mb-2">Retrieves all tasks with associated user and team information.</p>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`[
  {
    "id": 1,
    "title": "Setup Backend API",
    "description": "Create endpoints for user management",
    "assignee": "Alice Johnson",
    "team": "Backend Team",
    "priority": "high",
    "status": "in-progress",
    "dueDate": "2025-09-01",
    "createdDate": "2025-08-15"
  }
]`}
        </pre>
        <p>Status Codes: 200 - Success, 500 - Internal Server Error</p>

        <h3 className="text-xl font-semibold mt-6 mb-2">Create New Task</h3>
        <p className="mb-2"><strong>POST /postTasks</strong></p>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`{
  "title": "Implement user authentication",
  "description": "Add login and registration functionality",
  "assignedemployee_name": "John Doe",
  "team_name": "Backend Team",
  "priority": "high",
  "status": "todo",
  "dueDate": "2025-09-15"
}`}
        </pre>
        <p>Response:</p>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`{
  "message": "Task created successfully",
  "taskId": 123
}`}
        </pre>
        <p>Validation rules, status codes: 201, 400, 404, 500</p>

        <h3 className="text-xl font-semibold mt-6 mb-2">Update Task</h3>
        <p className="mb-2"><strong>PUT /editTasks/:id</strong></p>
        <p>Request body same as POST /postTasks. Status codes: 200, 400, 404, 500</p>

        <h3 className="text-xl font-semibold mt-6 mb-2">Complete Task</h3>
        <p className="mb-2"><strong>PUT /completedTask/:id</strong></p>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`{
  "message": "Task marked as completed"
}`}
        </pre>
        <p>Status codes: 200, 404, 500</p>

        <h3 className="text-xl font-semibold mt-6 mb-2">Delete Task</h3>
        <p className="mb-2"><strong>DELETE /deleteTask/:id</strong></p>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`{
  "message": "Task deleted successfully"
}`}
        </pre>
        <p>Status codes: 200, 404, 500</p>

        {/* Team Management Endpoints */}
        <h2 className="text-2xl font-semibold mb-4">Team Management Endpoints</h2>

        <h3 className="text-xl font-semibold mt-6 mb-2">Get All Teams</h3>
        <p className="mb-2"><strong>GET /teams</strong></p>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`[
  {
    "id": 1,
    "name": "Backend Team",
    "description": "Handles server-side development and APIs",
    "lead": "Alice Johnson",
    "lead_id": 1,
    "memberCount": 4,
    "activeTasks": 12,
    "completedTasks": 35,
    "members": [
      {
        "id": 1,
        "name": "Alice Johnson",
        "email": "alice@company.com",
        "role": "Senior Backend Developer",
        "department": "Engineering",
        "avatar": "/api/placeholder/40/40",
        "online": true
      }
    ]
  }
]`}
        </pre>
        <p>Status Codes: 200, 500</p>

        <h3 className="text-xl font-semibold mt-6 mb-2">Create New Team</h3>
        <p className="mb-2"><strong>POST /teams</strong></p>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`{
  "name": "DevOps Team",
  "description": "Infrastructure and deployment management",
  "lead_name": "Charlie Brown"
}`}
        </pre>

        <h3 className="text-xl font-semibold mt-6 mb-2">Add Team Member</h3>
        <p className="mb-2"><strong>PUT /addTeamMember</strong></p>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`{
  "username": "David Wilson",
  "teamName": "Frontend Team"
}`}
        </pre>

        <h3 className="text-xl font-semibold mt-6 mb-2">Remove Team Member</h3>
        <p className="mb-2"><strong>DELETE /removeMember/:teamId/:memberName</strong></p>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`{
  "message": "Member removed from team successfully"
}`}
        </pre>

        {/* Chat & Communication Endpoints */}
        <h2 className="text-2xl font-semibold mb-4">Chat & Communication Endpoints</h2>

        <h3 className="text-xl font-semibold mt-6 mb-2">Get All Channels</h3>
        <p className="mb-2"><strong>GET /channels</strong></p>

        <h3 className="text-xl font-semibold mt-6 mb-2">Get All Users</h3>
        <p className="mb-2"><strong>GET /users</strong></p>

        <h3 className="text-xl font-semibold mt-6 mb-2">Create Direct Message Channel</h3>
        <p className="mb-2"><strong>POST /create-dm</strong></p>

        {/* WebSocket Events */}
        <h2 className="text-2xl font-semibold mb-4">WebSocket Events (Socket.IO)</h2>
        <p className="mb-4">Connect to: <code>ws://localhost:5000</code></p>

        <h3 className="text-xl font-semibold mt-6 mb-2">Client → Server</h3>
        <p className="mb-2"><strong>send-message</strong></p>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`{
  "type": "dm",
  "channel_id": 15,
  "recipients": [1, 2],
  "sender": 1,
  "text": "Hello, how's the project going?"
}`}
        </pre>

        <h3 className="text-xl font-semibold mt-6 mb-2">Server → Client</h3>
        <p className="mb-2"><strong>receive-message</strong></p>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`{
  "id": 123,
  "sender": 2,
  "receiverId": 1,
  "text": "Hello, how's the project going?",
  "channel_id": 15,
  "time": "2025-09-09T10:30:00Z",
  "isOwn": false,
  "senderName": "Bob Smith"
}`}
        </pre>

        {/* Error Handling */}
        <h2 className="text-2xl font-semibold mb-4">Error Handling</h2>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`{
  "error": true,
  "message": "Detailed error message",
  "code": "ERROR_CODE",
  "details": {
    "field": "Additional error details"
  }
}`}
        </pre>
        <p>Common Error Codes: <code>VALIDATION_ERROR, NOT_FOUND, ALREADY_EXISTS, DATABASE_ERROR, INTERNAL_ERROR</code></p>

        <h3 className="text-xl font-semibold mt-6 mb-2">Rate Limiting</h3>
        <p className="mb-8">
          Not implemented in development. In production, consider: <br />
          API endpoints: 100 requests per minute per IP <br />
          WebSocket connections: 50 messages per minute per user
        </p>
      </div>
    </div>
  );
}

