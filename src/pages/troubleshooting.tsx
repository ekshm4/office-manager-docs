export default function TroubleShooting() {
  return (
    <div className="p-10 w-full h-full overflow-y-auto mx-auto text-black bg-white">
      <div className="mx-auto bg-white p-10">
        <h1 className="text-4xl font-bold mb-6">Office Manager - Troubleshooting & Success</h1>
        <p className="mb-8 text-lg">
          Resolve common issues and verify your Office Manager application is running smoothly.
        </p>

        {/* Common Issues */}
        <h2 className="text-2xl font-semibold mb-4">🐛 Common Issues</h2>

        <h3 className="text-xl font-semibold mt-6 mb-2">Port already in use</h3>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`# Find and kill the process
sudo lsof -t -i tcp:5000 | xargs kill -9`}
        </pre>

        <h3 className="text-xl font-semibold mt-6 mb-2">Database connection error</h3>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`# Check MySQL service
sudo systemctl status mysql
sudo systemctl start mysql`}
        </pre>

        <h3 className="text-xl font-semibold mt-6 mb-2">Module not found</h3>
        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install`}
        </pre>

        <h3 className="text-xl font-semibold mt-6 mb-2">CORS errors</h3>
        <ul className="list-disc list-inside ml-6 mb-8 space-y-2">
          <li>Ensure backend is running on port 5000</li>
          <li>Check that frontend is using the correct API URL</li>
        </ul>

        {/* Additional Resources */}
        <h2 className="text-2xl font-semibold mb-4">📚 Additional Resources</h2>
        <ul className="list-disc list-inside ml-6 mb-8 space-y-2">
          <li>Full Documentation</li>
          <li>API Reference</li>
          <li>Architecture Diagrams</li>
          <li>UX Design Guide</li>
        </ul>

        {/* Getting Help */}
        <h2 className="text-2xl font-semibold mb-4">🤝 Getting Help</h2>
        <ul className="list-disc list-inside ml-6 mb-8 space-y-2">
          <li>Check the console logs (browser developer tools)</li>
          <li>Verify all services are running</li>
          <li>Ensure database connection is working</li>
          <li>Check the troubleshooting section above</li>
        </ul>

        {/* Success */}
        <h2 className="text-2xl font-semibold mb-4">🎉 Success!</h2>
        <p className="mb-6">
          You now have a fully functional <strong>Office Manager</strong> application with:
        </p>
        <ul className="list-disc list-inside ml-6 space-y-2">
          <li>✅ Task management system</li>
          <li>✅ Team collaboration features</li>
          <li>✅ Real-time chat functionality</li>
          <li>✅ Responsive web interface</li>
          <li>✅ MySQL database backend</li>
          <li>✅ REST API with Socket.IO</li>
        </ul>
        <p className="mt-6">
          Start creating teams, assigning tasks, and collaborating in real-time!
        </p>
      </div>
    </div>
  );
}

