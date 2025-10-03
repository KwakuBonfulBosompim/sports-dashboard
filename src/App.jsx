// Imports
import { useState } from "react";
import { Line, Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { dashboardStats } from "./data";
import { athletes } from "./athletes";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

// Sample charts data
const lineData = {
  labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
  datasets: [
    {
      label: "Performance",
      data: [70, 75, 78, 80, 82],
      borderColor: "#3b82f6",
      backgroundColor: "#3b82f6",
      tension: 0.3,
    },
  ],
};

const barData = {
  labels: ["Endurance", "Strength", "Agility", "Recovery"],
  datasets: [
    {
      label: "Average Metrics",
      data: [80, 65, 70, 90],
      backgroundColor: ["#3b82f6", "#60a5fa", "#93c5fd", "#bfdbfe"],
    },
  ],
};

const pieData = {
  labels: ["Completed Sessions", "Missed Sessions", "Planned Sessions"],
  datasets: [
    {
      data: [50, 10, 40],
      backgroundColor: ["#3b82f6", "#f87171", "#60a5fa"],
    },
  ],
};

// Dashboard top stats
const topStats = [
  { title: "Total Athletes", value: 25 },
  { title: "Training Sessions", value: 48 },
  { title: "Average Performance", value: "78%" },
];

// Sample news/articles
const articles = [
  {
    title: "Breaking News: Athlete Sets New Record",
    summary: "An incredible performance today shocked the sports world...",
    image: "https://via.placeholder.com/300x150",
  },
  {
    title: "Top Training Tips for Endurance",
    summary: "Learn how top athletes maintain stamina through smart routines...",
    image: "https://via.placeholder.com/300x150",
  },
  {
    title: "Weekly Performance Insights",
    summary: "Analyzing last week’s stats for all athletes...",
    image: "https://via.placeholder.com/300x150",
  },
];

function App() {
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAthlete, setSelectedAthlete] = useState(null);

  const filteredAthletes = athletes.filter((athlete) =>
    athlete.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-blue-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg flex flex-col">
        <div className="p-6 text-2xl font-bold text-blue-600 border-b border-gray-200">
          Kwaku Bonful Bosompim
        </div>
        <nav className="flex-1 mt-6">
          {[
            "Dashboard",
            "Overview",
            "Stats",
            "Athletes",
            "All Athletes",
            "Add New",
            "Training",
            "Sessions",
            "Schedules",
            "Settings",
          ].map((item) => (
            <button
              key={item}
              className={`w-full text-left px-6 py-3 hover:bg-blue-100 hover:text-blue-800 font-semibold transition-colors ${
                activeSection === item ? "bg-blue-100 text-blue-800" : ""
              }`}
              onClick={() => setActiveSection(item)}
            >
              {item}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <header className="bg-blue-600 text-white p-6 shadow flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-wide">Sports Performance Dashboard</h1>
        </header>

        <main className="flex-1 p-10 overflow-y-auto">
          {activeSection === "Dashboard" && (
            <>
              {/* Horizontal Top Stats + Performance Chart */}
              <section className="flex flex-wrap gap-6 mb-10 justify-start items-start">
                {topStats.map((stat, index) => (
                  <div
                    key={index}
                    className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 flex-1 min-w-[220px] text-center"
                  >
                    <h3 className="text-2xl font-semibold text-gray-700">{stat.title}</h3>
                    <p className="text-4xl font-bold mt-2 text-blue-600">{stat.value}</p>
                  </div>
                ))}

                {/* Performance Over Time chart */}
                <div className="bg-white p-6 rounded-xl shadow-lg flex-1 min-w-[400px]">
                  <h3 className="text-2xl font-semibold text-gray-700 mb-4 text-center">
                    Performance Over Time
                  </h3>
                  <Line data={lineData} />
                </div>
              </section>

              {/* Additional Charts */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <h3 className="text-2xl font-semibold text-gray-700 mb-4">Average Metrics</h3>
                  <Bar data={barData} />
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg md:col-span-2">
                  <h3 className="text-2xl font-semibold text-gray-700 mb-4">Session Distribution</h3>
                  <Pie data={pieData} />
                </div>
              </section>

              {/* BBC-Inspired News & Insights Section */}
              <section>
                <h3 className="text-3xl font-bold text-gray-800 mb-6">News & Insights</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {articles.map((article, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
                    >
                      <img src={article.image} alt={article.title} className="w-full h-36 object-cover" />
                      <div className="p-4">
                        <h4 className="text-xl font-semibold mb-2">{article.title}</h4>
                        <p className="text-gray-700">{article.summary}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* Athletes Section */}
          {activeSection === "Athletes" && (
            <section>
              <h2 className="text-3xl font-bold mb-4">Athletes</h2>

              <input
                type="text"
                placeholder="Search athletes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="mb-4 p-2 border rounded w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />

              {!selectedAthlete ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full bg-white rounded-xl shadow-lg">
                    <thead>
                      <tr className="bg-blue-600 text-white text-left">
                        {["Name", "Position", "Team", "Speed", "Endurance"].map((header) => (
                          <th key={header} className="py-3 px-4 font-semibold">{header}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredAthletes.map((athlete) => (
                        <tr
                          key={athlete.id}
                          className="border-b hover:bg-blue-50 cursor-pointer transition-colors"
                          onClick={() => setSelectedAthlete(athlete)}
                        >
                          <td className="py-3 px-4">{athlete.name}</td>
                          <td className="py-3 px-4">{athlete.position}</td>
                          <td className="py-3 px-4">{athlete.team}</td>
                          <td className="py-3 px-4">{athlete.speed}</td>
                          <td className="py-3 px-4">{athlete.endurance}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <button
                    className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    onClick={() => setSelectedAthlete(null)}
                  >
                    ← Back to Athletes
                  </button>
                  <h3 className="text-2xl font-semibold mb-4">{selectedAthlete.name} - Performance</h3>
                  <Line
                    data={{
                      labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
                      datasets: [
                        {
                          label: "Performance",
                          data: [
                            selectedAthlete.speed,
                            selectedAthlete.speed + 1,
                            selectedAthlete.speed + 2,
                            selectedAthlete.speed + 1,
                            selectedAthlete.speed + 3,
                          ],
                          borderColor: "#3b82f6",
                          backgroundColor: "#3b82f6",
                          tension: 0.3,
                        },
                      ],
                    }}
                  />
                </div>
              )}
            </section>
          )}

          {/* Other Sections */}
          {activeSection !== "Dashboard" && activeSection !== "Athletes" && (
            <section>
              <h2 className="text-3xl font-bold mb-4">{activeSection}</h2>
              <p>{activeSection} Section Content</p>
            </section>
          )}
        </main>

        {/* Footer */}
        <footer className="bg-blue-600 text-white p-6 text-center text-lg font-semibold">
          © 2025 Kwaku Bonful Bosompim - Sports Performance Dashboard
        </footer>
      </div>
    </div>
  );
}

export default App;
