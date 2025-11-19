import React from 'react'      
import SuperAdminLayouts from '../../layouts/SuperAdminLayouts'
export default function SuperAdminDashboard() {
  return (
    <>
    <SuperAdminLayouts>

    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <p className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">
            Welcome, Super Admin!
          </p>
          <p className="text-base text-text-secondary-light dark:text-text-secondary-dark">
            Here's an overview of the system's activity.
          </p>
        </div>
        <button className="flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-bold text-white">
          <span className="material-symbols-outlined text-base">add_circle</span>
          Add New Question
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: "Total Users", count: "1,204", icon: "group", change: "+5.2%" },
          { title: "Total Sections", count: "15", icon: "view_agenda", change: "+1.5%" },
          { title: "Total Topics", count: "85", icon: "topic", change: "+8.0%" },
          { title: "Total Questions", count: "10,530", icon: "help_center", change: "+12.1%" },
        ].map((item) => (
          <div
            key={item.title}
            className="flex flex-col gap-2 rounded-xl border border-border-light dark:border-border-dark bg-container-light dark:bg-container-dark p-6 transition-shadow hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <p className="text-base font-medium text-text-secondary-light dark:text-text-secondary-dark">
                {item.title}
              </p>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <span className="material-symbols-outlined text-lg">{item.icon}</span>
              </div>
            </div>
            <p className="text-3xl font-bold text-text-primary-light dark:text-text-primary-dark">
              {item.count}
            </p>
            <p className="text-sm font-medium text-accent-green dark:text-accent-green-dark">
              {item.change} this month
            </p>
          </div>
        ))}
      </div>

      {/* Recent Activity Table */}
      <div>
        <h2 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark">
          Recent Activity
        </h2>
        <div className="mt-4 overflow-hidden rounded-xl border border-border-light dark:border-border-dark bg-container-light dark:bg-container-dark">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border-light dark:divide-border-dark">
              <thead className="bg-background-light dark:bg-background-dark">
                <tr>
                  {["Question", "Topic", "Author", "Date Added", "Actions"].map((th) => (
                    <th
                      key={th}
                      className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary-light dark:text-text-secondary-dark"
                    >
                      {th !== "Actions" ? th : <span className="sr-only">Actions</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border-light dark:divide-border-dark">
                {[
                  {
                    q: "What is the capital of France?",
                    t: "Geography",
                    a: "John Doe",
                    d: "2023-10-27",
                  },
                  {
                    q: "Solve for x: 2x + 5 = 15",
                    t: "Algebra",
                    a: "Jane Smith",
                    d: "2023-10-26",
                  },
                  {
                    q: 'Who wrote "To Kill a Mockingbird"?',
                    t: "Literature",
                    a: "Emily White",
                    d: "2023-10-25",
                  },
                ].map((row, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4 text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                      {row.q}
                    </td>
                    <td className="px-6 py-4 text-sm text-text-secondary-light dark:text-text-secondary-dark">
                      {row.t}
                    </td>
                    <td className="px-6 py-4 text-sm text-text-secondary-light dark:text-text-secondary-dark">
                      {row.a}
                    </td>
                    <td className="px-6 py-4 text-sm text-text-secondary-light dark:text-text-secondary-dark">
                      {row.d}
                    </td>
                    <td className="px-6 py-4 text-right text-sm font-medium">
                      <a href="#" className="text-primary hover:underline">
                        Edit
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
    </div>
    </SuperAdminLayouts>
    </>
  );
}
