import Image from "next/image";

import { BookOpen, Search, Users, BarChart3, ArrowRight, Zap } from 'lucide-react';


export default function Home() {
  return (
    <main>
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
        {/* Navigation */}
        <nav className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-2 text-2xl font-bold">
            <BookOpen className="w-8 h-8 text-blue-400" />
            <span>Stack Master</span>
          </div>
          <button className="bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded-lg font-semibold transition">
            Get Started
          </button>
        </nav>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-8 py-16 text-center">
          <div className="mb-6">
            <span className="inline-block bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm font-semibold">
              ✨ Smart Library Management
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Manage Your Library with <span className="text-blue-400">Confidence</span>
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Stack Master is a powerful, intuitive library management system designed to streamline book inventory, member management, and lending operations.
          </p>
          <button className="bg-blue-500 hover:bg-blue-600 px-8 py-4 rounded-lg font-bold text-lg flex items-center gap-2 mx-auto transition transform hover:scale-105">
            Start Your Free Trial
            <ArrowRight className="w-5 h-5" />
          </button>
        </section>

        {/* Features Section */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <h2 className="text-4xl font-bold text-center mb-16">Powerful Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 hover:border-blue-500 transition">
              <BookOpen className="w-12 h-12 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">Book Inventory</h3>
              <p className="text-slate-400">Track all books, editions, and copies with detailed metadata and availability status.</p>
            </div>

            {/* Feature 2 */}
            <div className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 hover:border-blue-500 transition">
              <Users className="w-12 h-12 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">Member Management</h3>
              <p className="text-slate-400">Manage library members, track borrowing history, and handle membership renewals.</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 hover:border-blue-500 transition">
              <Search className="w-12 h-12 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">Smart Search</h3>
              <p className="text-slate-400">Instantly find books by title, author, ISBN, or category with advanced filtering.</p>
            </div>

            {/* Feature 4 */}
            <div className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 hover:border-blue-500 transition">
              <BarChart3 className="w-12 h-12 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">Analytics</h3>
              <p className="text-slate-400">Get insights on borrowing patterns, popular books, and library performance metrics.</p>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="max-w-7xl mx-auto px-8 py-20 bg-slate-800/50 rounded-2xl border border-slate-700">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Why Choose Stack Master?</h2>
              <ul className="space-y-4">
                {['Lightning-fast search and retrieval', 'Automated fine management', 'Multi-branch support', 'Real-time notifications', 'Mobile-friendly interface'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-blue-400 flex-shrink-0" />
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 h-64 rounded-xl flex items-center justify-center border border-blue-500/30">
              <BookOpen className="w-32 h-32 text-blue-300 opacity-50" />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-8 py-20 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Library?</h2>
          <p className="text-xl text-slate-300 mb-8">Join libraries worldwide using Stack Master to simplify their operations.</p>
          <div className="flex gap-4 justify-center">
            <button className="bg-blue-500 hover:bg-blue-600 px-8 py-3 rounded-lg font-bold transition">
              Start Free Trial
            </button>
            <button className="border border-blue-500 text-blue-400 hover:bg-blue-500/10 px-8 py-3 rounded-lg font-bold transition">
              Schedule Demo
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-slate-700 mt-20 py-8 text-center text-slate-400">
          <p>&copy; 2024 Stack Master. All rights reserved.</p>
        </footer>
      </div>
    </main>
  );
}
