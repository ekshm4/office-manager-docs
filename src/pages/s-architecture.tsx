export default function ServerArch() {
  return (
    <div className="p-20 w-full h-full overflow-y-auto mx-auto text-gray-800 bg-white">
      <h1 className="text-3xl font-bold mb-6 ">
        4. Backend Server Architecture
      </h1>

      <p className="mb-6">
        The backend of the <strong>Office Manager</strong> is built on{" "}
        <strong>Node.js</strong> and <strong>Express.js</strong>, with{" "}
        <strong>MySQL</strong> serving as the database for persistent data
        storage. The architecture emphasizes modularity, scalability, and
        maintainability.
      </p>

      {/* Key Components */}
      <h2 className="text-2xl font-semibold mb-4 text-gray-700">Key Components</h2>
      <ul className="list-disc list-inside ml-6 text-gray-700 space-y-2">
        <li>
          <strong>server.js</strong>: The main entry point that initializes the
          Express application, configures middleware, and establishes the
          database connection.
        </li>
        <li>
          <strong>/routes</strong>: Contains API routes, with each file defining
          endpoints for specific resources (e.g., tasks, teams, users).
        </li>
        <li>
          <strong>/data</strong>: Houses the data access layer, including the
          database schema definitions and query logic.
        </li>
      </ul>

      {/* Database Schema */}
      <h2 className="text-2xl font-semibold mt-10 mb-4 text-gray-700">
        Database Schema
      </h2>
      <p className="mb-4">
        The schema is designed to support the core functionalities of the Office
        Manager, with normalized tables and clear relationships:
      </p>

      <div className="overflow-x-auto">
        <table className="table-auto border-collapse w-full text-sm shadow rounded-lg">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="border px-4 py-2">Table</th>
              <th className="border px-4 py-2">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border px-4 py-2 font-medium">users</td>
              <td className="border px-4 py-2">
                Stores user details such as username, password, and role.
              </td>
            </tr>
            <tr className="bg-white">
              <td className="border px-4 py-2 font-medium">teams</td>
              <td className="border px-4 py-2">
                Contains information about teams, including name, description,
                and assigned team lead.
              </td>
            </tr>
            <tr>
              <td className="border px-4 py-2 font-medium">team_members</td>
              <td className="border px-4 py-2">
                A junction table linking users to teams, enabling many-to-many
                relationships.
              </td>
            </tr>
            <tr className="bg-white">
              <td className="border px-4 py-2 font-medium">tasks</td>
              <td className="border px-4 py-2">
                Stores task data such as title, description, assignee, priority,
                and status.
              </td>
            </tr>
            <tr>
              <td className="border px-4 py-2 font-medium">channels</td>
              <td className="border px-4 py-2">
                Holds information about chat channels, including name and type
                (public/private).
              </td>
            </tr>
            <tr className="bg-white">
              <td className="border px-4 py-2 font-medium">chat_messages</td>
              <td className="border px-4 py-2">
                Records chat messages, including content, sender, and timestamp.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Summary */}
      <h2 className="text-2xl font-semibold mt-10 mb-4 text-gray-700">Summary</h2>
      <p>
        This backend structure ensures a clean separation of concerns:
        <strong> routes</strong> handle API endpoints, <strong>data</strong>{" "}
        manages database logic, and <strong>server.js</strong> orchestrates the
        application. With this design, the system is both extensible for future
        features (e.g., notifications, analytics) and efficient in handling the
        core needs of task, team, and communication management.
      </p>
    </div>
  );
}

