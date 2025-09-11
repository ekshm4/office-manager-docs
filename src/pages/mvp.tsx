export default function Mvp() {
  return (
    <div className="w-full h-full mx-auto p-20 text-black bg-white overflow-y-auto">
      <h1 className="text-3xl font-bold mb-6">
        3. Minimum Viable Product (MVP)
      </h1>

      <p className="mb-6">
        The Minimum Viable Product (MVP) for the <strong>Office Manager</strong> will
        concentrate on the <strong>essential features</strong> that deliver immediate value
        to users while laying a foundation for future enhancements. The goal is to provide
        a simple, usable, and functional product that addresses the most critical pain
        points of task and team management.
      </p>

      {/* Core Functionalities */}
      <h2 className="text-2xl font-semibold mb-4 text-gray-700">
        Core Functionalities Included in MVP:
      </h2>

      <ul className="space-y-6">
        <li>
          <h3 className="text-xl font-semibold text-black">1. User Authentication</h3>
          <ul className="list-disc list-inside ml-6 text-gray-700">
            <li>Secure user registration with email and password.</li>
            <li>Login system with encrypted passwords and session management.</li>
            <li>Basic role management (e.g., admin, user).</li>
            <li>Persistent user sessions across browser refresh.</li>
          </ul>
        </li>

        <li>
          <h3 className="text-xl font-semibold text-black">2. Task Management</h3>
          <ul className="list-disc list-inside ml-6 text-gray-700">
            <li>Create new tasks with essential details (title, description, due date).</li>
            <li>Assign tasks to users within the organization.</li>
            <li>
              Track task progress with basic statuses: <strong>To Do</strong>,{" "}
              <strong>In Progress</strong>, <strong>Completed</strong>.
            </li>
            <li>Ability to edit or delete tasks for flexibility.</li>
          </ul>
        </li>

        <li>
          <h3 className="text-xl font-semibold text-black">3. Team Management</h3>
          <ul className="list-disc list-inside ml-6 text-gray-700">
            <li>Create teams with a name and description.</li>
            <li>Add or remove members from a team.</li>
            <li>Assign a team lead for accountability.</li>
            <li>Simple team overview showing members and their assigned tasks.</li>
          </ul>
        </li>

        <li>
          <h3 className="text-xl font-semibold text-black">4. Dashboard</h3>
          <ul className="list-disc list-inside ml-6 text-gray-700">
            <li>Total tasks created.</li>
            <li>Tasks by status (To Do, In Progress, Completed).</li>
            <li>Total teams and number of members.</li>
            <li>A list of most recent tasks for quick access.</li>
            <li>Simple visual indicators (counters or charts) for quick insights.</li>
          </ul>
        </li>
      </ul>

      {/* Objectives */}
      <h2 className="text-2xl font-semibold mt-10 mb-4 text-black">MVP Objectives</h2>
      <ul className="list-disc list-inside ml-6 text-gray-700 space-y-2">
        <li>
          <strong>Provide immediate usability</strong> → Teams can start creating tasks,
          organizing members, and tracking progress right away.
        </li>
        <li>
          <strong>Lay the foundation</strong> → Architecture should allow for seamless
          scaling into advanced features such as real-time chat, analytics, and
          notifications.
        </li>
        <li>
          <strong>Validate the concept</strong> → Collect user feedback from real-world
          usage to guide which features to prioritize in future iterations.
        </li>
      </ul>
    </div>
  );
}

