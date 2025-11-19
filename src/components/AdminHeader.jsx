export default function AdminHeader() {
  return (
    <header className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-10 py-4 bg-white dark:bg-slate-900 sticky top-0 z-10">
      <h2 className="text-slate-900 dark:text-slate-50 text-lg font-bold">
        Admin Dashboard
      </h2>

      <div className="flex items-center gap-3">
        <div
          className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
          style={{
            backgroundImage:
              'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDEMvqxAnrIMEG6DA-qifzDRitNX3ZwdIPw6v1qjsX3gL3eTy-LTLcjfyD0pjFVhlya41SKyF61q0c299cEtpWhpeAHLUzfEA1iXiRDDZyEOa2SoPqhrWq0iRJzOAOhKM5cKkhBs53oA8bLsDrZDmeLpYIqCoQgOjmNcYNtiXYxfdKytbfG1iBJqjW7mXH2RLqwi7FO-IUI0jO4U2Fhi4VelL4xMnFCK4JY2IDMVBdiH-mpq_VolOocNt5OKPTAtfvyVHBRih3Ro8hP")',
          }}
        ></div>
        <div className="text-right">
          <p className="text-slate-800 dark:text-slate-200 font-semibold text-sm">
            Admin User
          </p>
          <p className="text-slate-500 dark:text-slate-400 text-xs">
            admin@qpms.com
          </p>
        </div>
      </div>
    </header>
  );
}
