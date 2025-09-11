export default function DevNotes() {
  return (
    <div className="p-10 w-full h-full overflow-y-auto mx-auto text-black bg-white">
      <div className="mx-auto bg-white p-10">
        <h1 className="text-4xl font-bold mb-6">Office Manager - Development Notes</h1>
        <p className="mb-8 text-lg">
          Important notes for developers working with the Office Manager application.
        </p>

        {/* CORS Configuration */}
        <h2 className="text-2xl font-semibold mb-4">CORS Configuration</h2>
        <p className="mb-6">
          The server is configured to accept requests from:
        </p>
        <ul className="list-disc list-inside ml-6 mb-8 space-y-2">
          <li><code>http://localhost:5173</code> (Vite dev server)</li>
          <li><code>http://localhost:3000</code> (Alternative dev server)</li>
        </ul>

        {/* Environment Variables */}
        <h2 className="text-2xl font-semibold mb-4">Environment Variables</h2>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-8">
{`PORT=5000
DB_HOST=localhost
DB_USER=office_user
DB_PASSWORD=Office12345@
DB_NAME=office_manager`}
        </pre>

        {/* Database Connection */}
        <h2 className="text-2xl font-semibold mb-4">Database Connection</h2>
        <p className="mb-8">
          The application uses <strong>MySQL2</strong> with connection pooling for optimal performance.
        </p>

        {/* Real-time Features */}
        <h2 className="text-2xl font-semibold mb-4">⚡ Real-time Features</h2>
        <p className="mb-6"> 
          Socket.IO is used for real-time features with room-based messaging:
        </p>
        <ul className="list-disc list-inside ml-6 mb-8 space-y-2">
          <li>Users join rooms based on their user ID</li>
          <li>Messages are broadcast to specific rooms</li>
          <li>Connection state is managed automatically</li>
        </ul>

        {/* Summary */}
        <h2 className="text-2xl font-semibold mb-4">Summary</h2>
        <p className="mb-8">
          This backend API provides a complete backend for the Office Manager application with comprehensive task management, team organization, and real-time communication capabilities.
        </p>
      </div>
    </div>
  );
}

