'use client';

import { DashboardProvider } from '@/context/DashboardContext';
import Navbar from '@/components/dashboard/Navbar';
import SummaryCards from '@/components/dashboard/SummaryCards';
import Charts from '@/components/dashboard/Charts';
import TransactionsTable from '@/components/dashboard/TransactionsTable';
import Insights from '@/components/dashboard/Insights';

export default function Home() {
  return (
    <DashboardProvider>
      <div className="min-h-screen bg-background">
        <Navbar />
        
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Dashboard Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Dashboard Overview
            </h1>
            <p className="mt-1 text-muted-foreground">
              Track your finances and stay on top of your spending
            </p>
          </div>

          {/* Summary Cards */}
          <section className="mb-8">
            <SummaryCards />
          </section>

          {/* Charts Section */}
          <section className="mb-8">
            <Charts />
          </section>

          {/* Transactions Table */}
          <section className="mb-8">
            <TransactionsTable />
          </section>

          {/* Insights Section */}
          <section className="mb-8">
            <Insights />
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-border py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-center text-sm text-muted-foreground">
              Finance Dashboard — Built with React &amp; Tailwind CSS
            </p>
          </div>
        </footer>
      </div>
    </DashboardProvider>
  );
}
