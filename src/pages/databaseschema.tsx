export default function DbSchema() {
  return (
    <div className="p-10 w-full h-full overflow-y-auto mx-auto text-black bg-white">
      <div className="mx-auto bg-white p-10">
        <h1 className="text-4xl font-bold mb-6">Office Manager - Database Schema Reference</h1>
        <p className="mb-8 text-lg">
          Overview of database tables, relationships, and API testing examples.
        </p>

        {/* Users Table */}
        <h2 className="text-2xl font-semibold mb-4">Users Table</h2>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  role VARCHAR(100),
  department VARCHAR(100),
  avatar VARCHAR(500),
  online BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);`}
        </pre>

        {/* Teams Table */}
        <h2 className="text-2xl font-semibold mb-4">Teams Table</h2>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`CREATE TABLE teams (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  lead_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (lead_id) REFERENCES users(id) ON DELETE SET NULL
);`}
        </pre>

        {/* Tasks Table */}
        <h2 className="text-2xl font-semibold mb-4">Tasks Table</h2>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  assignee_id INT,
  team_id INT,
  priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
  status ENUM('todo', 'in-progress', 'review', 'completed') DEFAULT 'todo',
  dueDate DATE,
  createdDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (assignee_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE CASCADE
);`}
        </pre>

        {/* Team Members Table */}
        <h2 className="text-2xl font-semibold mb-4">Team Members Table</h2>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`CREATE TABLE team_members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  team_id INT NOT NULL,
  user_id INT NOT NULL,
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_team_member (team_id, user_id)
);`}
        </pre>

        {/* Channels Table */}
        <h2 className="text-2xl font-semibold mb-4">Channels Table</h2>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`CREATE TABLE channels (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  type ENUM('channel', 'dm') DEFAULT 'channel',
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`}
        </pre>

        {/* Chat Messages Table */}
        <h2 className="text-2xl font-semibold mb-4">Chat Messages Table</h2>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`CREATE TABLE chat_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sender_id INT NOT NULL,
  receiver_id INT,
  channel_id INT NOT NULL,
  message TEXT NOT NULL,
  time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (channel_id) REFERENCES channels(id) ON DELETE CASCADE
);`}
        </pre>

        {/* API Testing */}
        <h2 className="text-2xl font-semibold mb-4">⚡ Testing the API</h2>

        <h3 className="text-xl font-semibold mt-6 mb-2">Using cURL</h3>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`# Get all tasks
curl -X GET http://localhost:5000/api/getTasks -H "Content-Type: application/json"

# Create a new task
curl -X POST http://localhost:5000/api/postTasks \\
  -H "Content-Type: application/json" \\
  -d '{
    "title": "Fix login bug",
    "description": "Resolve authentication issue",
    "assignedemployee_name": "John Doe",
    "team_name": "Backend Team",
    "priority": "high",
    "status": "todo",
    "dueDate": "2025-09-20"
  }'

# Create a new team
curl -X POST http://localhost:5000/api/teams \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "QA Team",
    "description": "Quality assurance and testing",
    "lead_name": "Sarah Wilson"
  }'`}
        </pre>

        <h3 className="text-xl font-semibold mt-6 mb-2">Using JavaScript / Fetch</h3>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`// Get all teams
const teams = await fetch('http://localhost:5000/api/teams')
  .then(response => response.json());

// Create a task
const newTask = await fetch('http://localhost:5000/api/postTasks', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    title: 'Implement feature X',
    description: 'Add new functionality',
    assignedemployee_name: 'Alice Johnson',
    team_name: 'Frontend Team',
    priority: 'medium',
    status: 'todo',
    dueDate: '2025-10-01'
  })
}).then(response => response.json());`}
        </pre>
      </div>
    </div>
  );
}

