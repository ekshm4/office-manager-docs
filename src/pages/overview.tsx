export default function Overview () {
  return (
    <div className="w-full h-full bg-gray-50 py-12 px-6 bg-white overflow-y-auto">
      <div className=" mx-auto bg-white p-10">
        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-900 mb-6 ">
          Office Manager Documentation
        </h1>

        {/* Section 1: Project Overview */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">
            1. Project Overview
          </h2>
          <p className="text-gray-700 leading-relaxed">
            The <span className="font-semibold">Office Manager</span> is a
            full-stack web application designed to streamline team collaboration
            and task management within an organization. It provides a
            centralized platform for creating and managing tasks, organizing
            teams, and facilitating real-time communication.
          </p>
        </section>

        {/* Section 2: Key Functionalities */}
        <section>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Key Functionalities
          </h2>

          <div className="space-y-6">
            {/* Dashboard */}
            <div>
              <h3 className="text-lg font-medium text-gray-900">Dashboard</h3>
              <p className="text-gray-700 mt-1">
                A centralized view of key metrics, including total tasks, active
                teams, pending tasks, and task completion rates. It also
                features widgets for recent tasks, team progress, and quick
                actions.
              </p>
            </div>

            {/* Task Management */}
            <div>
              <h3 className="text-lg font-medium text-gray-900">
                Task Management
              </h3>
              <p className="text-gray-700 mt-1">
                A robust task management system with a{" "}
                <span className="font-semibold">Kanban-style board</span>. Users
                can create, edit, delete, and assign tasks, set priorities and
                due dates, and track the status of each task (
                <span className="italic">
                  To Do, In Progress, Review, Completed
                </span>
                ).
              </p>
            </div>

            {/* Team Management */}
            <div>
              <h3 className="text-lg font-medium text-gray-900">
                Team Management
              </h3>
              <p className="text-gray-700 mt-1">
                Functionality to create and manage teams, assign team leads, and
                add or remove team members. Each team has a detailed view with
                member information, roles, and task-related statistics.
              </p>
            </div>

            {/* Real-time Chat */}
            <div>
              <h3 className="text-lg font-medium text-gray-900">
                Real-time Chat
              </h3>
              <p className="text-gray-700 mt-1">
                An integrated chat feature for seamless communication. It
                supports both{" "}
                <span className="font-semibold">public channels</span> for teams
                and <span className="font-semibold">private direct messages</span>{" "}
                between users.
              </p>
            </div>

            {/* User Management */}
            <div>
              <h3 className="text-lg font-medium text-gray-900">
                User Management
              </h3>
              <p className="text-gray-700 mt-1">
                A system for managing user roles and permissions.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

