export default function Getstarted() {
  return (
    <div className="p-10 w-full h-full overflow-y-auto mx-auto text-black bg-white">
      <div className="mx-auto bg-white p-10"> 
      <h1 className="text-4xl font-bold mb-6 ">
        Office Manager - Quick Start Guide
      </h1>
      <p className="mb-8 text-lg">
        Get your <strong>Office Manager</strong> application up and running in
        minutes!
      </p>

      {/* Prerequisites */}
      <h2 className="text-2xl font-semibold mb-4">Prerequisites</h2>
      <ul className="list-disc list-inside ml-6 mb-8 space-y-2">
        <li>
          <strong>Node.js</strong> (v18.0.0 or higher) -{" "}
          <a href="https://nodejs.org" className="text-blue-600 underline">
            Download here
          </a>
        </li>
        <li>
          <strong>MySQL</strong> (v8.0 or higher) -{" "}
          <a href="https://dev.mysql.com/downloads/mysql/" className="text-blue-600 underline">
            Download here
          </a>
        </li>
        <li>
          <strong>Git</strong> -{" "}
          <a href="https://git-scm.com/downloads" className="text-blue-600 underline">
            Download here
          </a>
        </li>
        <li>
          <strong>npm</strong> or <strong>yarn</strong> package manager
        </li>
      </ul>

      {/* Quick Setup */}
      <h2 className="text-2xl font-semibold mb-4">Quick Setup (5 Minutes)</h2>

      <h3 className="text-xl font-semibold mt-6 mb-2">Step 1: Clone the Repository</h3>
      <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
        git clone https://github.com/your-repo/office-manager.git{"\n"}
        cd office-manager
      </pre>

      <h3 className="text-xl font-semibold mt-6 mb-2">Step 2: Database Setup</h3>
      <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
        mysql -u root -p{"\n\n"}
        CREATE DATABASE office_manager;{"\n"}
        CREATE USER 'office_user'@'localhost' IDENTIFIED BY 'Office12345@';{"\n"}
        GRANT ALL PRIVILEGES ON office_manager.* TO 'office_user'@'localhost';{"\n"}
        FLUSH PRIVILEGES;{"\n"}
        EXIT;
      </pre>

      <h3 className="text-xl font-semibold mt-6 mb-2">Step 3: Backend Setup</h3>
      <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
        cd server{"\n"}
        npm install{"\n\n"}
        cat &gt; .env &lt;&lt; EOL{"\n"}
        PORT=5000{"\n"} 
        DB_HOST=localhost{"\n"}
        DB_USER=office_user{"\n"}
        DB_PASSWORD=Office12345@{"\n"}
        DB_NAME=office_manager{"\n"}
        EOL{"\n\n"}
        npm run devStart
      </pre>
      <p className="mb-8">
        Backend will now run at:{" "}
        <a href="http://localhost:5000" className="text-blue-600 underline">
          http://localhost:5000
        </a>
      </p>

      <h3 className="text-xl font-semibold mt-6 mb-2">Step 4: Frontend Setup</h3>
      <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
        cd client{"\n"}
        npm install{"\n"}
        npm run dev
      </pre>
      <p className="mb-8">
        Frontend will now run at:{" "}
        <a href="http://localhost:5173" className="text-blue-600 underline">
          http://localhost:5173
        </a>
      </p>

      {/* Verification */}
      <h2 className="text-2xl font-semibold mb-4">Verification</h2>
      <ul className="list-disc list-inside ml-6 mb-8 space-y-2">
        <li>
          Backend:{" "}
          <a href="http://localhost:5000/api/teams" className="text-blue-600 underline">
            http://localhost:5000/api/teams
          </a>{" "}
          should return <code>[]</code>
        </li>
        <li>Frontend: Visit <code>http://localhost:5173</code> → Dashboard loads</li>
        <li>Database: Tables created automatically</li>
      </ul>

      {/* Sample Data */}
      <h2 className="text-2xl font-semibold mb-4">What's Next? (Sample Data)</h2>
      <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-8">
        mysql -u office_user -p office_manager{"\n\n"}
        INSERT INTO users (name, email, role, department, avatar, online) VALUES{"\n"}
        ('Alice Johnson', 'alice@company.com', 'Senior Developer', 'Engineering', '/api/placeholder/40/40', true),{"\n"}
        ('Bob Smith', 'bob@company.com', 'Designer', 'Design', '/api/placeholder/40/40', false),{"\n"}
        ('Carol Brown', 'carol@company.com', 'Project Manager', 'Management', '/api/placeholder/40/40', true);{"\n\n"}
        INSERT INTO teams (name, description, lead_id) VALUES{"\n"}
        ('Frontend Team', 'Handles UI/UX development', 1),{"\n"}
        ('Backend Team', 'Manages server-side logic', 2);{"\n\n"}
        INSERT INTO team_members (team_id, user_id) VALUES (1,1), (1,2), (2,1), (2,3);{"\n\n"}
        INSERT INTO tasks (title, description, assignee_id, team_id, priority, status, dueDate) VALUES{"\n"}
        ('Setup Project', 'Initialize the project structure', 1, 1, 'high', 'completed', '2025-09-01'),{"\n"}
        ('Design Homepage', 'Create the main landing page design', 2, 1, 'medium', 'in-progress', '2025-09-15'),{"\n"}
        ('API Development', 'Develop REST API endpoints', 1, 2, 'high', 'todo', '2025-09-20');{"\n\n"}
        INSERT INTO channels (name, type, description) VALUES{"\n"}
        ('General', 'channel', 'General team discussions'),{"\n"}
        ('Development', 'channel', 'Development related chat');
      </pre>

      {/* Key Features */}
      <h2 className="text-2xl font-semibold mb-4">Key Features to Try</h2>
      <ul className="list-disc list-inside ml-6 space-y-2">
        <li>Dashboard → View team statistics and recent activity</li>
        <li>Tasks → Create, edit, and manage tasks with priorities</li>
        <li>Teams → Create teams and manage members</li>
        <li>Chat → Real-time messaging between members</li>
      </ul>
      </div>
    </div>
  );
}

