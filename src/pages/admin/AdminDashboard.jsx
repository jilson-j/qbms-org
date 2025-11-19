import React from 'react'
import AdminLayouts from '../../layouts/AdminLayouts'

export default function AdminDashboard () {
  return (
    <>
    <AdminLayouts>
    <div className="space-y-6">
      {/* Stats */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Total Questions", value: "1,234", icon: "help_center" },
          { title: "Total Paragraphs", value: "56", icon: "description" },
          { title: "Pending Questions", value: "12", icon: "pending_actions", color: "text-amber-500" },
          { title: "Approved Questions", value: "1,150", icon: "check_circle", color: "text-emerald-500" },
        ].map((item) => (
          <div
            key={item.title}
            className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
          >
            <div className="flex justify-between items-center">
              <p className="text-slate-600 dark:text-slate-400 text-base font-medium">
                {item.title}
              </p>
              <span className={`material-symbols-outlined ${item.color || "text-slate-400 dark:text-slate-500"}`}>
                {item.icon}
              </span>
            </div>
            <p className={`text-3xl font-bold ${item.color || "text-slate-900 dark:text-slate-50"}`}>
              {item.value}
            </p>
          </div>
        ))}
      </section>

      {/* Activity / Chart placeholders */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Chart */}
        <section className="lg:col-span-2 flex flex-col gap-2 rounded-xl border border-slate-200 dark:border-slate-800 p-6 bg-white dark:bg-slate-900">
          <h3 className="text-slate-800 dark:text-slate-200 text-lg font-semibold">
            Questions by Type
          </h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            A breakdown of all questions in the system.
          </p>
          <div className="grid min-h-[250px] grid-flow-col gap-6 grid-rows-[1fr_auto] items-end justify-items-center px-3 pt-8">
            {[
              { label: "MCQ", height: "90%", value: "850" },
              { label: "Fill Blanks", height: "35%", value: "150" },
              { label: "True/False", height: "30%", value: "120" },
              { label: "Essay", height: "15%", value: "64" },
              { label: "Short Answer", height: "10%", value: "50" },
            ].map((bar) => (
              <div key={bar.label} className="flex flex-col w-full h-full justify-end items-center gap-2">
                <p className="text-slate-700 dark:text-slate-300 font-medium">{bar.value}</p>
                <div className="bg-primary/80 w-full rounded-t-lg" style={{ height: bar.height }}></div>
                <p className="text-slate-500 dark:text-slate-400 text-xs font-medium">{bar.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Activity */}
        <section className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800">
            <h3 className="text-slate-800 dark:text-slate-200 text-lg font-semibold">
              Recent Activity
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Latest updates from users.
            </p>
          </div>
          <ul className="flex flex-col divide-y divide-slate-200 dark:divide-slate-800 p-2">
            {[
              {
                user: "Jane Doe",
                action: "added a new question",
                detail: '"History of Ancient Rome"',
                time: "2m ago",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvudp61Vta_XnU0TkypsDzXd0KI4byWBOeyx3mTwi9ap9tXin9N-4zwkHg6axvFFw6jrrhfkeuQGhk2D8XOTN2L8EK0va3DqBFAJwrxeXBU8U2aVd9sGEGK66ypvx56Jr3B7TzK3WyDFEoyXab_G5_IktemvIS44ilUPPBfEha18OMoYBpUnmx9Z9SJbx7HvIOZN9B29_zg6AECE6o1w3r1Eb_y3-8rL61j5DjmZ_zoKYQfk1xNqQATf_SHyU4kWEoLOCiVTeTsgo7",
              },
              {
                user: "John Smith",
                action: "approved a question",
                detail: '"Calculus Fundamentals"',
                time: "1h ago",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRn_WWghA6aeobwU_jdlelEu6IOQFPV_ZdfLfHcyqPXj5QoI83--md4yDge9kZSM1jSd4xWA0cl41eaYy-wPN6eMoTwYiX5L4TvpYPx59vhC_xoErYoJhWxHcyHrhMJQ-eO8hvi9JbG7q6nIPaehfr3UCL2UIiBeO96Jvcx0JtQAFEF3lUF4jtrZ03zSbqXDY2IhJKNUCboPcmD_RB_K5TlWErZXgankGAI0saVRahcZ9UhVHVyiUec41fWhyvKX9BKDeqJwvN61wB",
              },
            ].map((activity) => (
              <li key={activity.user} className="flex items-center gap-4 p-4">
                <div
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
                  style={{ backgroundImage: `url(${activity.img})` }}
                ></div>
                <div className="flex-1">
                  <p className="text-slate-800 dark:text-slate-200 text-sm font-medium">
                    {activity.user} {activity.action}
                  </p>
                  <p className="text-slate-500 dark:text-slate-400 text-xs">{activity.detail}</p>
                </div>
                <p className="text-slate-400 dark:text-slate-500 text-xs">{activity.time}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
    </AdminLayouts>

    </>
  )
}
