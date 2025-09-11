
import Mermaid from 'react-mermaid2';

export default function SDiagram() {

  const diagram = `mermaid
sequenceDiagram
    participant Browser as Browser
    participant Client as React Client (Vite)
    participant User as User App (Vite) 
    participant Server as Express Server
    participant Socket as Socket.IO
    participant DB as MySQL Database

    Note over Browser,DB: Application Initialization
    Browser->>Client: Access application
    Client->>Client: Load React Router, Query Client
    Client->>Server: GET /api/teams
    Server->>DB: Query teams, users, tasks
    DB-->>Server: Return teams data
    Server-->>Client: Teams with members & stats
    Client->>Client: Render Dashboard Layout

    Note over Browser,DB: Task Management Flow
    Browser->>Client: Navigate to /tasks
    Client->>Server: GET /api/getTasks
    Server->>DB: SELECT tasks JOIN users JOIN teams
    DB-->>Server: Return task list with assignees
    Server-->>Client: Tasks data
    Client->>Client: Render Tasks page with Kanban board

    Browser->>Client: Create new task
    Client->>Server: POST /api/postTasks
    Note right of Server: {title, description, assignedemployee_name, team_name, priority, status, dueDate}
    Server->>DB: Find user & team IDs
    DB-->>Server: Return IDs
    Server->>DB: INSERT INTO tasks
    Server->>DB: INSERT INTO team_members (if needed)
    DB-->>Server: Task created
    Server-->>Client: Success response
    Client->>Client: Update UI, refetch tasks

    Browser->>Client: Edit existing task
    Client->>Server: PUT /api/editTasks/:id
    Server->>DB: UPDATE tasks SET ...
    DB-->>Server: Task updated
    Server-->>Client: Success response

    Browser->>Client: Mark task as completed
    Client->>Server: PUT /api/completedTask/:id
    Server->>DB: UPDATE tasks SET status='completed'
    DB-->>Server: Status updated
    Server-->>Client: Success response

    Note over Browser,DB: Team Management Flow
    Browser->>Client: Navigate to /teams
    Client->>Server: GET /api/teams
    Server->>DB: Complex query with JOINs & JSON_ARRAYAGG
    Note right of Server: Get teams with members, lead, task counts
    DB-->>Server: Return enriched team data
    Server-->>Client: Teams with member details
    Client->>Client: Render Teams page

    Browser->>Client: Create new team
    Client->>Server: POST /api/teams
    Note right of Server: {name, description, lead_name}
    Server->>DB: Find lead user by name
    DB-->>Server: Return lead_id
    Server->>DB: INSERT INTO teams
    DB-->>Server: Team created
    Server-->>Client: Success response

    Browser->>Client: Add member to team
    Client->>Server: PUT /api/addTeamMember
    Note right of Server: {username, teamName}
    Server->>DB: Find user & team IDs
    DB-->>Server: Return IDs
    Server->>DB: INSERT INTO team_members
    DB-->>Server: Member added
    Server-->>Client: Success response

    Browser->>Client: Remove team member
    Client->>Server: DELETE /api/removeMember/:teamId/:memberName
    Server->>DB: DELETE FROM team_members
    DB-->>Server: Member removed
    Server-->>Client: Success response

    Note over Browser,DB: Real-time Chat Flow
    Browser->>Client: Navigate to /chat
    Client->>Server: GET /api/channels
    Server->>DB: SELECT * FROM channels
    DB-->>Server: Channel list
    Server-->>Client: Available channels

    Client->>Server: GET /api/users
    Server->>DB: SELECT * FROM users
    DB-->>Server: User list
    Server-->>Client: Users for DM

    Client->>Socket: Connect with Socket.IO
    Note right of Socket: User joins their own room (userId)
    Socket->>Socket: socket.join(userId.toString())

    Browser->>Client: Create DM channel
    Client->>Server: POST /api/create-dm
    Note right of Server: {user1, user2}
    Server->>DB: Check if DM exists
    DB-->>Server: DM channel info
    alt DM doesn't exist
        Server->>DB: INSERT INTO channels (dm type)
        DB-->>Server: New DM created
    end
    Server-->>Client: DM channel ID

    Browser->>Client: Send message
    Client->>Socket: Emit 'send-message'
    Note right of Socket: {type, channel_id, recipients, sender, text}
    Socket->>DB: INSERT INTO chat_messages
    DB-->>Socket: Message saved with ID
    
    Socket->>Client: Emit 'receive-message' to sender
    Note right of Socket: Immediate feedback to sender
    
    alt Message type is DM
        Socket->>Socket: Find receiver ID
        Socket->>Client: Emit 'receive-message' to receiver room
        Note right of Socket: Direct message to specific user
    else Message type is channel
        Socket->>Socket: Broadcast to all recipients except sender
        loop For each recipient
            Socket->>Client: Emit 'receive-message' to user room
        end
    end

    Client->>Client: Display message in chat UI

    Note over Browser,DB: Database Schema Overview
    Note right of DB: Tables: users, teams, team_members, tasks, channels, chat_messages
    Note right of DB: Foreign keys maintain referential integrity
    Note right of DB: Cascading deletes handle cleanup

    Note over Browser,DB: Architecture Summary
    Note over Client: React + TypeScript + Vite
    Note over Client: TanStack Query for API state
    Note over Client: Socket.IO client for real-time
    Note over Client: React Router for navigation
    Note over Client: Radix UI + Tailwind for components
    
    Note over Server: Express.js with CORS & Socket.IO
    Note over Server: RESTful API endpoints
    Note over Server: Real-time WebSocket communication
    Note over Server: MySQL2 for database queries
    
    Note over DB: MySQL database
    Note over DB: Relational schema with JOINs
    Note over DB: JSON_ARRAYAGG for nested data 
  `;

  return (
    <div className="p-10 w-full h-full overflow-y-auto mx-auto text-black bg-white">
      <div className="mx-auto bg-white p-10">
        <h1 className="text-4xl font-bold mb-6">Office Manager - System Sequence Diagram</h1>
        <p className="mb-8 text-lg">
          Based on the codebase analysis, this sequence diagram illustrates how the Office Manager application works.
        </p>

        {/* Mermaid Diagram */}
        <h2 className="text-2xl font-semibold mb-4">Sequence Diagram</h2>
        <div>
          {diagram}
        </div>

        {/* Key Architecture Components */}
        <h2 className="text-2xl font-semibold mb-4">Key Architecture Components</h2>

        <h3 className="text-xl font-semibold mt-4 mb-2">Frontend (Client & User Apps)</h3>
        <ul className="list-disc list-inside ml-6 mb-6 space-y-2">
          <li>React + TypeScript with Vite for fast development</li>
          <li>React Router for SPA navigation (/dashboard, /tasks, /teams, /chat)</li>
          <li>TanStack Query for server state management and caching</li>
          <li>Socket.IO Client for real-time chat communication</li>
          <li>Radix UI + Tailwind CSS for modern, accessible components</li>
        </ul>

        <h3 className="text-xl font-semibold mt-4 mb-2">Backend (Server)</h3>
        <ul className="list-disc list-inside ml-6 mb-6 space-y-2">
          <li>Express.js server with CORS support</li>
          <li>Socket.IO for WebSocket-based real-time communication</li>
          <li>RESTful API with endpoints for CRUD operations</li>
          <li>MySQL2 driver for database connectivity</li>
          <li>Environment configuration with dotenv</li>
        </ul>

        <h3 className="text-xl font-semibold mt-4 mb-2">Database (MySQL)</h3>
        <ul className="list-disc list-inside ml-6 mb-6 space-y-2">
          <li>Relational schema with proper foreign keys</li>
          <li>Tables: Users, Teams, Tasks, Channels, Chat Messages</li>
          <li>Complex JOINs for enriched data queries</li>
          <li>JSON aggregation for nested member data</li>
        </ul>

        <h3 className="text-xl font-semibold mt-4 mb-2">Real-time Features</h3>
        <ul className="list-disc list-inside ml-6 mb-6 space-y-2">
          <li>Room-based messaging (users join their own rooms)</li>
          <li>Direct messages and channel broadcasting</li>
          <li>Immediate feedback to message senders</li>
          <li>Real-time task updates and team notifications</li>
        </ul>

        <h3 className="text-xl font-semibold mt-4 mb-2">Key Flows</h3>
        <ul className="list-disc list-inside ml-6 space-y-2">
          <li>Task Management: CRUD operations with team assignment</li>
          <li>Team Management: Dynamic member management with role assignments</li>
          <li>Real-time Chat: WebSocket-based messaging with DM and channel support</li>
          <li>Dashboard Integration: Unified view of tasks, teams, and recent activity</li>
        </ul>
      </div>
    </div>
  );
}

