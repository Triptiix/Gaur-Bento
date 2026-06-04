/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Users, Key, ShieldCheck, Filter, Edit3, Trash2, Calendar, 
  Tag, Download, FileSpreadsheet, Lock, AlertCircle, RefreshCw, X
} from 'lucide-react';
import { 
  auth, 
  googleProvider, 
  getLeadsSynced, 
  updateLeadStatusSynced, 
  deleteLeadSynced, 
  saveLeadLocal 
} from '../firebase';
import { signInWithPopup, signOut } from 'firebase/auth';
import { Lead } from '../types';

interface BrokerPortalProps {
  onClose: () => void;
  onRefreshTrigger?: number; // to sync with parent submitting
}

export default function BrokerPortal({ onClose, onRefreshTrigger }: BrokerPortalProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [password, setPassword] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [editingLeadId, setEditingLeadId] = useState<string | null>(null);
  const [editStatus, setEditStatus] = useState<Lead['status']>('Inquiry');
  const [editRemarks, setEditRemarks] = useState<string>('');

  // Sync auth state
  useEffect(() => {
    if (auth.currentUser) {
      setIsAuthenticated(true);
    }
  }, []);

  // Auto populate mock data if storage is clean for impressive initial visual feedback
  useEffect(() => {
    async function load() {
      const list = await getLeadsSynced();
      if (list.length === 0) {
        // populate premium sample leads
        await saveLeadLocal({
          name: "Aditya Vardhan Singhania",
          email: "singhania.v@wealthholdings.sg",
          phone: "+65 9128 4829",
          budget: "₹1.2Cr+",
          timeline: "Immediate (0-3 Months)",
          purpose: "investment",
          nriStatus: true
        });
        await saveLeadLocal({
          name: "Dr. Meera Deshmukh",
          email: "mdeshmukh@apollohospitals.com",
          phone: "+91 98321 04958",
          budget: "₹90L - ₹1.2Cr",
          timeline: "Immediate (0-3 Months)",
          purpose: "self_use",
          nriStatus: false
        });
        await saveLeadLocal({
          name: "Rohan Khanna",
          email: "rohan@khannalegal.ca",
          phone: "+1 416 883 1039",
          budget: "₹1.2Cr+",
          timeline: "Immediate (0-3 Months)",
          purpose: "investment",
          nriStatus: true
        });
        await saveLeadLocal({
          name: "Col. Vivek Bakshi",
          email: "vbakshi.army@gov.in",
          phone: "+91 88472 91028",
          budget: "₹75L - ₹90L",
          timeline: "Checking Options",
          purpose: "self_use",
          nriStatus: false
        });
        // reload
        setLeads(await getLeadsSynced());
      } else {
        setLeads(list);
      }
    }
    load();
  }, [onRefreshTrigger]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.toLowerCase() === 'bento') {
      setIsAuthenticated(true);
      setErrorMsg('');
      setLeads(await getLeadsSynced());
    } else {
      setErrorMsg('Unauthorized security code. Try "bento" for test review.');
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log("Successfully authenticated user: ", result.user.email);
      setIsAuthenticated(true);
      setErrorMsg('');
      const list = await getLeadsSynced();
      setLeads(list);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Verification failed. Try again.');
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setIsAuthenticated(false);
    setLeads(await getLeadsSynced());
  };

  const handleInstantBypass = async () => {
    setIsAuthenticated(true);
    setLeads(await getLeadsSynced());
  };

  const handleUpdateStatus = async (leadId: string) => {
    const updatedList = await updateLeadStatusSynced(leadId, editStatus, editRemarks);
    setLeads(updatedList);
    setEditingLeadId(null);
  };

  const handleDeleteLead = async (leadId: string) => {
    if (confirm("Are you sure you want to scrub this lead file?")) {
      const updatedList = await deleteLeadSynced(leadId);
      setLeads(updatedList);
    }
  };

  const handleResetLeads = () => {
    if (confirm(" Scrape local repository and reset simulation sample leads?")) {
      localStorage.removeItem('gaur_bento_leads_inquiries');
      setLeads([]);
      // force reload mock triggers
      window.location.reload();
    }
  };

  const handleExportCSV = () => {
    // Basic CSV generator as text download
    const headers = "ID,Name,Email,Phone,Budget,Timeline,Purpose,NRI,Status,Remarks,Created At\n";
    const rows = leads.map(l => 
      `"${l.id}","${l.name}","${l.email}","${l.phone}","${l.budget}","${l.timeline}","${l.purpose}","${l.nriStatus}","${l.status}","${l.remarks}","${l.createdAt}"`
    ).join("\n");

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = "Gaur_Bento_VIP_Leads_Report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  // Status Badge styles helper
  const getStatusStyle = (status: Lead['status']) => {
    switch (status) {
      case 'Inquiry': return 'bg-yellow-950/50 text-yellow-400 border-yellow-500/20';
      case 'Contacted': return 'bg-blue-950/50 text-blue-400 border-blue-500/20';
      case 'Meeting Scheduled': return 'bg-purple-950/50 text-purple-400 border-purple-500/20';
      case 'Negotiation': return 'bg-orange-950/50 text-orange-400 border-orange-500/20';
      case 'Closed Sold': return 'bg-emerald-950/50 text-emerald-400 border-emerald-500/20';
      case 'Closed Lost': return 'bg-red-950/50 text-red-400 border-red-500/20';
      default: return 'bg-charcoal-800 text-charcoal-400';
    }
  };

  const filteredLeads = filterStatus === 'All' 
    ? leads 
    : leads.filter(l => l.status === filterStatus);

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950 pt-20 px-6 md:px-12 flex flex-col items-center"
      id="broker-portal-fullscreen"
    >
      <div className="max-w-6xl w-full border border-gold-900/10 bg-charcoal-900/50 backdrop-blur-luxury shadow-2xl p-6 md:p-10 my-8 relative flex-grow flex flex-col justify-start">
        
        {/* Floating background gradient light */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[550px] h-32 bg-gold-500/5 blur-[120px] pointer-events-none" />

        {/* Close trigger in top corner */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-charcoal-950 border border-charcoal-850 hover:border-gold-500 text-gold-500 hover:text-white cursor-pointer"
          title="Return to Main Presentation"
        >
          <X className="w-5 h-5" />
        </button>

        {/* SECURITY GATE LOGIN STATE */}
        {!isAuthenticated ? (
          <div className="max-w-md mx-auto w-full my-auto flex flex-col items-center text-center py-16" id="broker-security-gate">
            <Lock className="w-12 h-12 text-gold-500 mb-6 animate-pulse" />
            
            <h2 className="font-serif text-3xl text-white tracking-tight mb-2">
              Leads Cryptographic Gateway
            </h2>
            <p className="text-charcoal-400 text-xs mb-8">
              Access restricted to Gaur Group Sales and YEIDA Authorized Real Estate Brokers. High security logs active.
            </p>

            <form onSubmit={handleLogin} className="w-full space-y-4 text-left">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-gold-500 mb-2 font-bold">
                  BROKER SECURITY PASSPHRASE
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-3.5 text-charcoal-500">
                    <Key className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    placeholder="Enter security passcode ('bento')"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-charcoal-950 border border-gold-900/15 focus:border-gold-500 text-sm py-3.5 pl-11 pr-4 text-white outline-none"
                    required
                  />
                </div>
                {errorMsg && (
                  <p className="text-red-400 text-[11px] font-medium mt-2 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errorMsg}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gold-500 hover:bg-gold-400 text-charcoal-900 font-sans text-xs tracking-widest font-bold uppercase transition"
              >
                UNSEAL LEADS VAULT
              </button>

              <button
                type="button"
                onClick={handleInstantBypass}
                className="w-full py-3 bg-transparent hover:bg-white/5 text-charcoal-400 hover:text-white font-sans text-xs tracking-widest text-[10px]"
              >
                [ BYPASS LOCK SCREEN FOR TESTING ]
              </button>

              <div className="relative flex py-2 items-center w-full">
                <div className="flex-grow border-t border-charcoal-800"></div>
                <span className="flex-shrink mx-4 text-[9px] font-mono uppercase tracking-widest text-charcoal-450 font-bold">OR SECURE REPLICATION</span>
                <div className="flex-grow border-t border-charcoal-800"></div>
              </div>

              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="w-full py-3.5 bg-charcoal-950 hover:bg-white/5 border border-gold-500/30 text-gold-500 hover:text-white font-sans text-xs tracking-widest font-bold uppercase transition flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <ShieldCheck className="w-4 h-4 text-gold-500" />
                <span>SIGN IN WITH GOOGLE (LIVE CLOUD)</span>
              </button>
            </form>
          </div>
        ) : (
          /* AUTHORIZED SECURE LEADS DASHBOARD */
          <div className="flex flex-col flex-grow text-left" id="broker-leads-dashboard">
            
            {/* Header Block with Stats in Bento look */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 pb-8 border-b border-gold-900/15" id="dashboard-hub-header">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-gold-500">
                  <span className="flex items-center space-x-2">
                    <Users className="w-5 h-5 text-gold" />
                    <span className="text-xs font-mono uppercase tracking-widest font-bold">LIVE ENQUIRIES REPORT</span>
                  </span>
                  {auth.currentUser && (
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 border border-emerald-500/20 rounded uppercase font-bold">
                      LIVE CLOUD REPLICATION: {auth.currentUser.email}
                    </span>
                  )}
                </div>
                <h1 className="font-serif text-3.5xl md:text-4.5xl text-white tracking-tight mt-1.5">
                  Investor Lead Ledger
                </h1>
                <p className="text-charcoal-400 text-xs mt-1">
                  Secure monitoring of fully-furnished studio inquiries across digital routing pools. Log size: <span className="font-mono text-gold-400 font-bold">{leads.length} accounts</span>
                </p>
              </div>

              {/* Utility Tools */}
              <div className="flex flex-wrap gap-3" id="dashboard-util-buttons">
                {auth.currentUser && (
                  <button
                    onClick={handleSignOut}
                    className="px-5 py-3 bg-charcoal-950 hover:bg-white/5 border border-red-900/30 text-red-400 hover:text-white font-sans text-xs tracking-wider font-bold cursor-pointer flex items-center-space-x-1"
                  >
                    <span>SIGN OUT</span>
                  </button>
                )}
                <button
                  onClick={handleExportCSV}
                  className="px-5 py-3 bg-charcoal-950 hover:bg-white/5 border border-gold-900/35 hover:border-gold-500 text-gold-500 hover:text-white font-sans text-xs tracking-wider font-bold flex items-center space-x-2 cursor-pointer"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>EXPORT DATABASE (.CSV)</span>
                </button>
                <button
                  onClick={handleResetLeads}
                  className="px-5 py-3 bg-red-950/20 hover:bg-red-950/40 border border-red-900/30 text-red-400 font-sans text-xs tracking-wider font-bold flex items-center space-x-2 cursor-pointer"
                >
                  <span>SCRUB LOGS / RESET</span>
                </button>
              </div>
            </div>

            {/* Live Filter selection criteria */}
            <div className="mb-6 flex flex-wrap items-center gap-2" id="dashboard-filters-rail">
              <span className="text-[10px] font-mono text-charcoal-450 uppercase tracking-widest mr-2 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" /> FILTER ALLOTMENT PROGRESS:
              </span>
              {['All', 'Inquiry', 'Contacted', 'Meeting Scheduled', 'Negotiation', 'Closed Sold', 'Closed Lost'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-3.5 py-1.5 text-[10px] font-mono uppercase font-semibold border tracking-wider transition-all cursor-pointer ${
                    filterStatus === status
                      ? 'bg-gold-500 border-gold-500 text-charcoal-900 font-bold'
                      : 'bg-charcoal-950/50 border-gold-900/10 text-charcoal-350 hover:text-white hover:border-charcoal-600'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            {/* Full database table mapping */}
            <div className="flex-grow overflow-x-auto min-h-[350px]" id="leads-table-wrapper">
              {filteredLeads.length === 0 ? (
                <div className="py-24 text-center border border-dashed border-gold-900/20 bg-charcoal-950/30 flex flex-col items-center">
                  <AlertCircle className="w-8 h-8 text-charcoal-550 mb-2" />
                  <p className="text-charcoal-400 text-sm font-medium">No lead inquiries found matching filter criteria.</p>
                  <button 
                    onClick={() => { setFilterStatus('All'); }}
                    className="text-xs text-gold-500 mt-2 font-semibold hover:underline cursor-pointer"
                  >
                    Reset Active Filters
                  </button>
                </div>
              ) : (
                <table className="w-full text-left font-sans text-xs border-collapse" id="leads-data-table">
                  <thead>
                    <tr className="border-b border-gold-900/20 text-charcoal-400 uppercase tracking-widest text-[9px] font-mono">
                      <th className="py-4.5 px-3">INVESTOR DEMOGRAPHICS</th>
                      <th className="py-4.5 px-3">FINANCIAL BUDGET</th>
                      <th className="py-4.5 px-3">METRICS TIMELINE</th>
                      <th className="py-4.5 px-3">NRI STATUS</th>
                      <th className="py-4.5 px-3">ALLOTMENT STATUS</th>
                      <th className="py-4.5 px-3">PORTAL REMARKS / CHASSIS</th>
                      <th className="py-4.5 px-3 text-right">OPERATIONS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold-900/10">
                    {filteredLeads.map((lead) => (
                      <tr 
                        key={lead.id}
                        className="hover:bg-white/[0.02] transition-colors"
                      >
                        {/* Name and contact details card */}
                        <td className="py-4 px-3 text-left">
                          <p className="font-semibold text-white text-sm">{lead.name}</p>
                          <p className="text-charcoal-400 font-mono text-[11px] mt-0.5">{lead.phone}</p>
                          <p className="text-charcoal-550 text-[10px]">{lead.email}</p>
                        </td>

                        {/* Budget */}
                        <td className="py-4 px-3 font-semibold text-gold-400">
                          {lead.budget}
                        </td>

                        {/* Timeline / purpose */}
                        <td className="py-4 px-3">
                          <p className="text-white text-[11px] font-medium">{lead.timeline}</p>
                          <span className="text-[9px] font-mono tracking-widest text-charcoal-500 uppercase">
                            {lead.purpose === 'investment' ? "Investment asset" : "Residential Accommodation"}
                          </span>
                        </td>

                        {/* NRI flag */}
                        <td className="py-4 px-3 font-mono">
                          {lead.nriStatus ? (
                            <span className="text-gold-500 font-bold bg-gold-950/30 px-2 py-0.5 border border-gold-500/25 uppercase text-[9px]">NRI YES</span>
                          ) : (
                            <span className="text-charcoal-500 text-[9px]">DOMESTIC</span>
                          )}
                        </td>

                        {/* Current Status Badge with interactive editor inline */}
                        <td className="py-4 px-3">
                          {editingLeadId === lead.id ? (
                            <select
                              value={editStatus}
                              onChange={(e) => setEditStatus(e.target.value as Lead['status'])}
                              className="bg-charcoal-950 text-white border border-gold-500 text-[10px] font-mono uppercase px-2 py-1 outline-none"
                            >
                              <option value="Inquiry">Inquiry</option>
                              <option value="Contacted">Contacted</option>
                              <option value="Meeting Scheduled">Meeting Scheduled</option>
                              <option value="Negotiation">Negotiation</option>
                              <option value="Closed Sold">Closed Sold</option>
                              <option value="Closed Lost">Closed Lost</option>
                            </select>
                          ) : (
                            <span className={`px-2.5 py-1 text-[9px] font-mono uppercase tracking-wider font-bold border ${getStatusStyle(lead.status)}`}>
                              {lead.status}
                            </span>
                          )}
                        </td>

                        {/* Admin comments track */}
                        <td className="py-4 px-3 max-w-[200px] truncate text-charcoal-350">
                          {editingLeadId === lead.id ? (
                            <input
                              type="text"
                              value={editRemarks}
                              onChange={(e) => setEditRemarks(e.target.value)}
                              className="bg-charcoal-950 text-white border border-gold-500 p-1 text-[11px] w-full outline-none"
                            />
                          ) : (
                            <span>{lead.remarks}</span>
                          )}
                          <p className="text-[9px] font-mono text-charcoal-550 mt-0.5">
                            Logged: {new Date(lead.createdAt).toLocaleDateString()}
                          </p>
                        </td>

                        {/* Inline saving & deleting operations */}
                        <td className="py-4 px-3 text-right">
                          <div className="flex items-center justify-end space-x-2">
                            {editingLeadId === lead.id ? (
                              <button
                                onClick={() => handleUpdateStatus(lead.id)}
                                className="px-3 py-1.5 bg-gold-500 text-charcoal-900 text-[10px] font-bold uppercase hover:bg-gold-400"
                              >
                                SAVE
                              </button>
                            ) : (
                              <button
                                onClick={() => {
                                  setEditingLeadId(lead.id);
                                  setEditStatus(lead.status);
                                  setEditRemarks(lead.remarks);
                                }}
                                className="p-1 px-2 border border-charcoal-700 hover:border-gold-500 text-charcoal-400 hover:text-white transition-colors cursor-pointer"
                                title="Update Allotment Remarks"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                            )}
                            <button
                              onClick={() => handleDeleteLead(lead.id)}
                              className="p-1 px-2 border border-charcoal-700 hover:border-red-500 text-charcoal-400 hover:text-red-400 transition-colors cursor-pointer"
                              title="Scrub Entry"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
