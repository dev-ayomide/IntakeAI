'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Lead } from '@/lib/supabase';

export default function DashboardPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    loadLeads();
  }, []);

  const loadLeads = async () => {
    try {
      const response = await fetch('/api/intake');
      const data = await response.json();

      if (data.leads) {
        setLeads(data.leads);
      }
    } catch (error) {
      console.error('Error loading leads:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'qualified':
        return { color: 'text-green-600 bg-green-500/10 border-green-500/20', shadow: 'shadow-green-500/5', label: 'Qualified' };
      case 'not_fit':
        return { color: 'text-red-500 bg-red-500/10 border-red-500/20', shadow: 'shadow-red-500/5', label: 'Not a fit' };
      case 'booked':
        return { color: 'text-blue-500 bg-blue-500/10 border-blue-500/20', shadow: 'shadow-blue-500/5', label: 'Booked' };
      default:
        return { color: 'text-black/40 bg-black/5 border-black/5', shadow: 'shadow-black/5', label: 'New' };
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(date);
  };

  const filteredLeads = filter === 'all'
    ? leads
    : leads.filter(lead => lead.status === filter);

  const stats = {
    total: leads.length,
    qualified: leads.filter(l => l.status === 'qualified').length,
    notFit: leads.filter(l => l.status === 'not_fit').length,
    new: leads.filter(l => l.status === 'new').length,
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#fafafa] flex items-center justify-center">
        <div className="w-10 h-10 border-[3px] border-black/5 border-t-black rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafafa] mesh-gradient selection:bg-black selection:text-white pb-32">
      {/* Header */}
      <header className="glass border-b border-black/[0.03] sticky top-0 z-50">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <Link href="/" className="w-8 h-8 bg-black rounded-lg flex items-center justify-center transform hover:rotate-6 transition-transform cursor-pointer shadow-lg shadow-black/5">
                <div className="w-3 h-3 bg-white rounded-sm"></div>
              </Link>
              <span className="text-[17px] font-bold tracking-tighter text-black uppercase">IntakeAI</span>
            </div>
            <Link
              href="/"
              className="text-[13px] font-bold px-6 py-2.5 bg-black text-white rounded-full hover:scale-105 active:scale-95 transition-all shadow-xl shadow-black/10 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              New intake
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-6 lg:px-10 pt-16">
        {/* Title */}
        <div className="mb-14 animate-fade-in">
          <h1 className="text-[32px] font-bold tracking-[-0.04em] text-black mb-3">
            Leads pipeline
          </h1>
          <p className="text-[13px] font-bold text-black/30 uppercase tracking-[0.2em]">
            Managing {stats.total} potential {stats.total === 1 ? 'partnership' : 'partnerships'}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16 animate-fade-in delay-100">
          <button
            onClick={() => setFilter('all')}
            className={`text-left p-8 rounded-[2rem] border transition-all relative overflow-hidden group ${
              filter === 'all'
                ? 'bg-black text-white border-black shadow-2xl shadow-black/20'
                : 'glass border-black/[0.05] hover:border-black/10 hover:shadow-xl shadow-sm'
            }`}
          >
            <div className={`absolute top-0 right-0 w-24 h-24 rounded-full -mr-12 -mt-12 transition-colors ${filter === 'all' ? 'bg-white/10' : 'bg-black/[0.02]'}`}></div>
            <p className={`text-[11px] font-bold mb-6 tracking-[0.15em] uppercase ${filter === 'all' ? 'text-white/40' : 'text-black/30'}`}>
              Volume
            </p>
            <p className="text-[28px] font-bold tracking-tighter leading-none">{stats.total}</p>
          </button>

          <button
            onClick={() => setFilter('qualified')}
            className={`text-left p-8 rounded-[2rem] border transition-all relative overflow-hidden group ${
              filter === 'qualified'
                ? 'bg-green-600 text-white border-green-600 shadow-2xl shadow-green-600/20'
                : 'glass border-black/[0.05] hover:border-black/10 hover:shadow-xl shadow-sm'
            }`}
          >
            <div className={`absolute top-0 right-0 w-24 h-24 rounded-full -mr-12 -mt-12 transition-colors ${filter === 'qualified' ? 'bg-white/20' : 'bg-black/[0.02]'}`}></div>
            <p className={`text-[11px] font-bold mb-6 tracking-[0.15em] uppercase ${filter === 'qualified' ? 'text-white/60' : 'text-black/30'}`}>
              Qualified
            </p>
            <p className="text-[28px] font-bold tracking-tighter leading-none">{stats.qualified}</p>
          </button>

          <button
            onClick={() => setFilter('not_fit')}
            className={`text-left p-8 rounded-[2rem] border transition-all relative overflow-hidden group ${
              filter === 'not_fit'
                ? 'bg-red-500 text-white border-red-500 shadow-2xl shadow-red-500/20'
                : 'glass border-black/[0.05] hover:border-black/10 hover:shadow-xl shadow-sm'
            }`}
          >
            <div className={`absolute top-0 right-0 w-24 h-24 rounded-full -mr-12 -mt-12 transition-colors ${filter === 'not_fit' ? 'bg-white/20' : 'bg-black/[0.02]'}`}></div>
            <p className={`text-[11px] font-bold mb-6 tracking-[0.15em] uppercase ${filter === 'not_fit' ? 'text-white/60' : 'text-black/30'}`}>
              Deficit
            </p>
            <p className="text-[28px] font-bold tracking-tighter leading-none">{stats.notFit}</p>
          </button>

          <button
            onClick={() => setFilter('new')}
            className={`text-left p-8 rounded-[2rem] border transition-all relative overflow-hidden group ${
              filter === 'new'
                ? 'bg-blue-500 text-white border-blue-500 shadow-2xl shadow-blue-500/20'
                : 'glass border-black/[0.05] hover:border-black/10 hover:shadow-xl shadow-sm'
            }`}
          >
            <div className={`absolute top-0 right-0 w-24 h-24 rounded-full -mr-12 -mt-12 transition-colors ${filter === 'new' ? 'bg-white/20' : 'bg-black/[0.02]'}`}></div>
            <p className={`text-[11px] font-bold mb-6 tracking-[0.15em] uppercase ${filter === 'new' ? 'text-white/60' : 'text-black/30'}`}>
              Velocity
            </p>
            <p className="text-[28px] font-bold tracking-tighter leading-none">{stats.new}</p>
          </button>
        </div>

        {/* Filter Breadcrumb */}
        {filter !== 'all' && (
          <div className="mb-8 flex items-center gap-3 animate-fade-in">
            <span className="text-[12px] font-bold text-black/20 uppercase tracking-widest">Active filter:</span>
            <button
              onClick={() => setFilter('all')}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-black text-white text-[10px] font-bold rounded-full hover:scale-105 transition-all uppercase tracking-widest"
            >
              {filter.replace('_', ' ')}
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        {/* Leads list */}
        <div className="space-y-6 animate-fade-in delay-200">
          {filteredLeads.length === 0 ? (
            <div className="glass border-black/[0.03] rounded-[2.5rem] p-24 text-center">
              <div className="w-20 h-20 bg-black/[0.02] rounded-3xl flex items-center justify-center mx-auto mb-8 border border-black/[0.03]">
                 <svg className="w-10 h-10 text-black/10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12h-3m3 0l-3-3m3 3l-3 3M12 21V3" />
                 </svg>
              </div>
              <p className="text-[18px] font-bold text-black/50 mb-3 uppercase tracking-tight">
                {filter === 'all' ? 'No leads found' : `No ${filter.replace('_', ' ')} leads`}
              </p>
              <Link
                href="/"
                className="text-[13px] font-bold text-black hover:scale-110 transition-transform inline-block uppercase tracking-widest border-b-2 border-black"
              >
                Launch an intake session
              </Link>
            </div>
          ) : (
            filteredLeads.map((lead, index) => {
              const statusConfig = getStatusConfig(lead.status);
              return (
                <Link
                  key={lead.id}
                  href={`/chat/${lead.id}`}
                  className="block glass border-black/[0.03] rounded-[2rem] p-8 md:p-10 hover:border-black/10 hover:scale-[1.01] hover:shadow-2xl shadow-sm transition-all group relative overflow-hidden"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-black/[0.01] rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150"></div>
                  
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 relative">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-4 mb-6">
                        <h3 className="text-[18px] font-bold tracking-tight text-black">
                          {lead.name}
                        </h3>
                        <span className={`inline-flex items-center h-6 px-3 text-[9px] font-bold tracking-[0.15em] rounded-full uppercase border shadow-sm ${statusConfig.color} ${statusConfig.shadow}`}>
                          {statusConfig.label}
                        </span>
                      </div>
                      
                      <p className="text-[12px] font-bold text-black/30 uppercase tracking-widest mb-6">{lead.email}</p>
                      
                      <p className="text-[14px] text-black/60 font-medium mb-8 line-clamp-2 leading-[1.6]">
                        {lead.service_interest}
                      </p>
                      
                      <div className="flex flex-wrap items-center gap-8">
                        <div className="flex flex-col">
                           <span className="text-[10px] font-bold text-black/20 uppercase tracking-widest mb-1">Created</span>
                           <span className="text-[13px] font-bold text-black/60">{formatDate(lead.created_at)}</span>
                        </div>
                        {lead.budget && (
                           <div className="flex flex-col">
                              <span className="text-[10px] font-bold text-black/20 uppercase tracking-widest mb-1">Budget</span>
                              <span className="text-[13px] font-bold text-black/60">{lead.budget}</span>
                           </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                       <span className="hidden md:block text-[11px] font-bold text-black/20 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">View conversation</span>
                       <div className="w-12 h-12 rounded-2xl bg-black/5 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all shadow-sm">
                          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                       </div>
                    </div>
                  </div>
                </Link>
              );
            })
          )}
        </div>
      </main>
    </div>
  );
}
