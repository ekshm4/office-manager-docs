export default function Social() {
  return (
    <div className="w-full h-full overflow-y-auto bg-white py-12 px-6">
      <div className=" mx-auto bg-white p-10">
        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          2. Societal Impact and Market Introduction
        </h1>

        {/* How This Project Helps Society */}
        <h2 className="text-xl font-semibold text-gray-800 mb-3">
          How This Project Helps Society:
        </h2>
        <p className="text-gray-700 mb-4">
          In an increasingly digital and remote work environment, effective
          collaboration tools are essential for productivity and team cohesion.
          The Office Manager addresses this need by providing a unified and
          intuitive platform for managing workflows and communication. This can
          lead to:
        </p>

        <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
          <li>
            <span className="font-semibold">Increased Productivity:</span> By
            centralizing task and team management, the application helps reduce
            the time spent on administrative overhead and allows teams to focus
            on their core work.
          </li>
          <li>
            <span className="font-semibold">Improved Collaboration:</span> The
            real-time chat and team management features foster a more
            collaborative and connected work environment, regardless of physical
            location.
          </li>
          <li>
            <span className="font-semibold">Greater Transparency:</span> The
            application provides a clear overview of project progress and
            individual responsibilities, which can lead to better accountability
            and more effective resource allocation.
          </li>
        </ul>

        {/* Market Introduction */}
        <h2 className="text-xl font-semibold text-gray-800 mb-3">
          Market Introduction:
        </h2>
        <p className="text-gray-700 mb-6">
          The Office Manager can be introduced to the market as a solution for
          small to medium-sized businesses (SMBs) and startups that need a
          cost-effective and easy-to-use project management tool. It can be
          positioned as a more accessible alternative to more complex and
          expensive enterprise solutions.
        </p>

        {/* Gains in Society */}
        <h2 className="text-xl font-semibold text-gray-800 mb-3">
          Gains in Society:
        </h2>
        <p className="text-gray-700">
          The widespread adoption of tools like the Office Manager can
          contribute to a more efficient and flexible work culture. By enabling
          remote work and improving team collaboration, it can help businesses
          of all sizes to thrive in the modern economy.
        </p>
      </div>
    </div>
  );
}

