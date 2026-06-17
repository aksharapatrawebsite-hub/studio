
'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useFirestore, useCollection } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { 
  LayoutDashboard, Users, Heart, DollarSign, FileDown, 
  Search, IndianRupee, Globe, TrendingUp, 
  MessageSquare, LogOut, Loader2,
  ShieldCheck, CreditCard, CalendarDays, BarChart3,
  Contact2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow 
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useMemoFirebase } from '@/firebase/use-memo-firebase';

export default function AdminDashboard() {
  const router = useRouter();
  const db = useFirestore();
  const { toast } = useToast();
  const [isAuthed, setIsAuthed] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('total');

  // Check Auth
  useEffect(() => {
    const auth = typeof window !== 'undefined' ? localStorage.getItem('admin_auth') : null;
    if (auth !== 'true') {
      router.push('/login');
    } else {
      setIsAuthed(true);
    }
  }, [router]);

  // Firestore Queries
  const donationsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'donationLeads'), orderBy('createdAt', 'desc'));
  }, [db]);

  const leadsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'memberLeads'), orderBy('createdAt', 'desc'));
  }, [db]);

  const queriesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'paymentQueries'), orderBy('createdAt', 'desc'));
  }, [db]);

  const { data: allDonations, loading: loadingDonations } = useCollection(donationsQuery);
  const { data: memberLeads, loading: loadingLeads } = useCollection(leadsQuery);
  const { data: paymentQueries, loading: loadingQueries } = useCollection(queriesQuery);

  // Filtered Donation Data
  const donationCategories = useMemo(() => {
    const donations = allDonations || [];
    const indian = donations.filter(d => d.paymentRegion === 'indian');
    const international = donations.filter(d => d.paymentRegion === 'international');
    const monthly = donations.filter(d => d.donationType === 'monthly');

    return {
      total: donations,
      indian,
      international,
      monthly
    };
  }, [allDonations]);

  // Statistics
  const stats = useMemo(() => {
    const totalINR = donationCategories.indian.reduce((acc, curr) => acc + Number(curr.amount || 0), 0);
    const totalUSD = donationCategories.international.reduce((acc, curr) => acc + Number(curr.amount || 0), 0);

    return {
      totalLeads: memberLeads?.length || 0,
      totalDonors: allDonations?.length || 0,
      indianDonations: donationCategories.indian.length,
      internationalDonations: donationCategories.international.length,
      monthlyDonors: donationCategories.monthly.length,
      totalINR,
      totalUSD
    };
  }, [allDonations, donationCategories, memberLeads]);

  const handleLogout = () => {
    localStorage.removeItem('admin_auth');
    router.push('/login');
  };

  const exportToCSV = (data: any[], filename: string) => {
    if (!data || !data.length) {
      toast({
        title: "No Data",
        description: `There are no records to export for ${filename}.`,
      });
      return;
    }
    
    // Clean data for CSV
    const cleanedData = data.map(item => {
      const newItem = { ...item };
      // Convert Firebase timestamps to readable strings
      if (newItem.createdAt && typeof newItem.createdAt.toDate === 'function') {
        newItem.createdAt = newItem.createdAt.toDate().toISOString();
      }
      delete newItem.id; // Remove the internal ID
      return newItem;
    });

    const headers = Object.keys(cleanedData[0]).join(',');
    const rows = cleanedData.map(obj => 
      Object.keys(obj)
        .map(key => `"${String(obj[key] || '').replace(/"/g, '""')}"`)
        .join(',')
    ).join('\n');
    
    const csvContent = "data:text/csv;charset=utf-8," + headers + "\n" + rows;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${filename}_Report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: "Export Successful",
      description: `${filename} report has been downloaded.`,
    });
  };

  const handleExportActive = () => {
    if (activeTab === 'total') exportToCSV(donationCategories.total, 'Total_Donation_Leads');
    else if (activeTab === 'indian') exportToCSV(donationCategories.indian, 'Indian_Donation_Leads');
    else if (activeTab === 'international') exportToCSV(donationCategories.international, 'International_Donation_Leads');
    else if (activeTab === 'monthly') exportToCSV(donationCategories.monthly, 'Monthly_Donor_Leads');
    else if (activeTab === 'leads') exportToCSV(memberLeads || [], 'Member_Signup_Leads');
    else if (activeTab === 'queries') exportToCSV(paymentQueries || [], 'Payment_Queries');
  };

  if (!isAuthed) return null;

  const DonationTable = ({ data }: { data: any[] }) => {
    const filtered = data.filter(d => 
      d.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
      d.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
      <Table>
        <TableHeader className="bg-slate-50/50">
          <TableRow className="border-slate-50">
            <TableHead className="text-[9px] font-black uppercase tracking-widest text-slate-400">Date</TableHead>
            <TableHead className="text-[9px] font-black uppercase tracking-widest text-slate-400">Donor Name</TableHead>
            <TableHead className="text-[9px] font-black uppercase tracking-widest text-slate-400">Amount</TableHead>
            <TableHead className="text-[9px] font-black uppercase tracking-widest text-slate-400">Region</TableHead>
            <TableHead className="text-[9px] font-black uppercase tracking-widest text-slate-400">Frequency</TableHead>
            <TableHead className="text-[9px] font-black uppercase tracking-widest text-slate-400">Status</TableHead>
            <TableHead className="text-[9px] font-black uppercase tracking-widest text-slate-400">Contact / Address</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loadingDonations ? (
            <TableRow><TableCell colSpan={7} className="h-32 text-center"><Loader2 className="animate-spin mx-auto text-primary" /></TableCell></TableRow>
          ) : filtered.length === 0 ? (
            <TableRow><TableCell colSpan={7} className="h-32 text-center text-slate-400">No records found matching criteria.</TableCell></TableRow>
          ) : filtered.map((donation: any) => (
            <TableRow key={donation.id} className="hover:bg-slate-50/50 transition-colors">
              <TableCell className="text-xs font-medium">
                {donation.createdAt?.toDate ? donation.createdAt.toDate().toLocaleDateString() : 'Pending'}
              </TableCell>
              <TableCell className="text-xs font-bold text-secondary">{donation.name}</TableCell>
              <TableCell className="text-xs font-black">
                {donation.currency === 'INR' ? '₹' : '$'}{donation.amount}
              </TableCell>
              <TableCell>
                <Badge variant="outline" className={`text-[8px] uppercase font-black ${donation.paymentRegion === 'indian' ? 'border-primary/20 text-primary' : 'border-accent/20 text-accent'}`}>
                  {donation.paymentRegion}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant="secondary" className="text-[8px] font-bold uppercase tracking-wider">
                  {donation.donationType || 'One-Time'}
                </Badge>
              </TableCell>
              <TableCell>
                 <Badge className={`text-[8px] font-black uppercase ${donation.status === 'completed' ? 'bg-emerald-500' : 'bg-slate-200 text-slate-500'}`}>
                   {donation.status || 'Initiated'}
                 </Badge>
              </TableCell>
              <TableCell className="text-[9px] text-slate-400">
                <span className="font-bold text-slate-600">{donation.email}</span><br/>
                {donation.phone}<br/>
                <span className="italic">{donation.mailingAddress}</span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="bg-secondary text-white py-4 px-6 md:px-12 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center shadow-lg">
            <LayoutDashboard size={20} className="text-white" />
          </div>
          <div>
            <h1 className="font-headline text-xl font-bold">Admin Dashboard</h1>
            <p className="text-[9px] uppercase tracking-[0.2em] text-accent font-black">Akshara Patra Portal</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={handleLogout} className="text-white/60 hover:text-white hover:bg-white/10 text-[10px] font-black uppercase tracking-widest">
            <LogOut size={14} className="mr-2" /> Logout
          </Button>
        </div>
      </header>

      <div className="container mx-auto p-4 md:p-8 max-w-7xl space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <Card className="border-none shadow-sm rounded-2xl bg-white overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center">
                  <IndianRupee size={24} />
                </div>
                <Badge variant="outline" className="text-[9px] border-primary/20 text-primary uppercase font-black">Domestic</Badge>
              </div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Indian Leads</p>
              <h3 className="text-2xl font-black text-secondary">₹{stats.totalINR.toLocaleString()}</h3>
              <p className="text-[9px] text-slate-400 mt-2">From {stats.indianDonations} intents</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm rounded-2xl bg-white overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-accent/5 text-accent rounded-xl flex items-center justify-center">
                  <Globe size={24} />
                </div>
                <Badge variant="outline" className="text-[9px] border-accent/20 text-accent uppercase font-black">Global</Badge>
              </div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Global Leads</p>
              <h3 className="text-2xl font-black text-secondary">${stats.totalUSD.toLocaleString()}</h3>
              <p className="text-[9px] text-slate-400 mt-2">From {stats.internationalDonations} intents</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm rounded-2xl bg-white overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-orange-500/5 text-orange-500 rounded-xl flex items-center justify-center">
                  <CalendarDays size={24} />
                </div>
              </div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Monthly Sponsors</p>
              <h3 className="text-2xl font-black text-secondary">{stats.monthlyDonors}</h3>
              <p className="text-[9px] text-slate-400 mt-2">Active recurring intents</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm rounded-2xl bg-white overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-emerald-500/5 text-emerald-500 rounded-xl flex items-center justify-center">
                  <TrendingUp size={24} />
                </div>
              </div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">AI Member Leads</p>
              <h3 className="text-2xl font-black text-secondary">{stats.totalLeads}</h3>
              <p className="text-[9px] text-slate-400 mt-2">Natural language inquiries</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Area */}
        <Card className="border-none shadow-xl rounded-[2rem] overflow-hidden bg-white">
          <CardHeader className="p-6 md:p-10 border-b border-slate-50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="font-headline text-2xl font-bold">Data Hub & Lead Management</CardTitle>
                <CardDescription className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Real-time donation intents and member signups</CardDescription>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <Input 
                    placeholder="Search name or email..." 
                    className="pl-10 h-10 w-full sm:w-64 rounded-xl" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Button onClick={handleExportActive} variant="outline" className="h-10 rounded-xl text-[10px] font-black uppercase tracking-widest border-slate-200">
                  <FileDown size={16} className="mr-2" /> Export CSV
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Tabs defaultValue="total" className="w-full" onValueChange={setActiveTab}>
              <TabsList className="w-full justify-start h-auto bg-slate-50 border-b border-slate-100 p-2 gap-2 overflow-x-auto no-scrollbar">
                <TabsTrigger value="total" className="rounded-xl px-6 py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm text-[10px] font-black uppercase tracking-widest whitespace-nowrap">
                  <BarChart3 className="mr-2 w-3.5 h-3.5" /> All Donation Leads
                </TabsTrigger>
                <TabsTrigger value="indian" className="rounded-xl px-6 py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm text-[10px] font-black uppercase tracking-widest whitespace-nowrap">
                  <CreditCard className="mr-2 w-3.5 h-3.5" /> Indian Leads
                </TabsTrigger>
                <TabsTrigger value="international" className="rounded-xl px-6 py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm text-[10px] font-black uppercase tracking-widest whitespace-nowrap">
                  <Globe className="mr-2 w-3.5 h-3.5" /> International
                </TabsTrigger>
                <TabsTrigger value="monthly" className="rounded-xl px-6 py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm text-[10px] font-black uppercase tracking-widest whitespace-nowrap">
                  <CalendarDays className="mr-2 w-3.5 h-3.5" /> Monthly Sponsors
                </TabsTrigger>
                <TabsTrigger value="leads" className="rounded-xl px-6 py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm text-[10px] font-black uppercase tracking-widest whitespace-nowrap">
                  <Users className="mr-2 w-3.5 h-3.5" /> Member Signups
                </TabsTrigger>
                <TabsTrigger value="queries" className="rounded-xl px-6 py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm text-[10px] font-black uppercase tracking-widest whitespace-nowrap">
                  <MessageSquare className="mr-2 w-3.5 h-3.5" /> Payment Queries
                </TabsTrigger>
              </TabsList>

              <TabsContent value="total" className="p-0 animate-in fade-in duration-300">
                <DonationTable data={donationCategories.total} />
              </TabsContent>

              <TabsContent value="indian" className="p-0 animate-in fade-in duration-300">
                <DonationTable data={donationCategories.indian} />
              </TabsContent>

              <TabsContent value="international" className="p-0 animate-in fade-in duration-300">
                <DonationTable data={donationCategories.international} />
              </TabsContent>

              <TabsContent value="monthly" className="p-0 animate-in fade-in duration-300">
                <DonationTable data={donationCategories.monthly} />
              </TabsContent>

              <TabsContent value="leads" className="p-0 animate-in fade-in duration-300">
                <Table>
                  <TableHeader className="bg-slate-50/50">
                    <TableRow className="border-slate-50">
                      <TableHead className="text-[9px] font-black uppercase tracking-widest text-slate-400">Date</TableHead>
                      <TableHead className="text-[9px] font-black uppercase tracking-widest text-slate-400">Name</TableHead>
                      <TableHead className="text-[9px] font-black uppercase tracking-widest text-slate-400">Location</TableHead>
                      <TableHead className="text-[9px] font-black uppercase tracking-widest text-slate-400">Phone</TableHead>
                      <TableHead className="text-[9px] font-black uppercase tracking-widest text-slate-400">Original Query</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {loadingLeads ? (
                      <TableRow><TableCell colSpan={5} className="h-32 text-center"><Loader2 className="animate-spin mx-auto text-primary" /></TableCell></TableRow>
                    ) : memberLeads?.length === 0 ? (
                      <TableRow><TableCell colSpan={5} className="h-32 text-center text-slate-400">No member leads yet.</TableCell></TableRow>
                    ) : memberLeads?.filter(l => l.name?.toLowerCase().includes(searchTerm.toLowerCase())).map((lead: any) => (
                      <TableRow key={lead.id} className="hover:bg-slate-50/50 transition-colors">
                        <TableCell className="text-xs font-medium">
                          {lead.createdAt?.toDate ? lead.createdAt.toDate().toLocaleDateString() : 'Pending'}
                        </TableCell>
                        <TableCell className="text-xs font-bold text-secondary">{lead.name}</TableCell>
                        <TableCell className="text-[9px] font-bold uppercase tracking-wider text-slate-500">{lead.state}, {lead.country}</TableCell>
                        <TableCell className="text-xs">{lead.phone}</TableCell>
                        <TableCell className="text-[10px] text-slate-400 italic line-clamp-1 max-w-xs" title={lead.rawQuery}>{lead.rawQuery}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>

              <TabsContent value="queries" className="p-0 animate-in fade-in duration-300">
                <Table>
                  <TableHeader className="bg-slate-50/50">
                    <TableRow className="border-slate-50">
                      <TableHead className="text-[9px] font-black uppercase tracking-widest text-slate-400">Date</TableHead>
                      <TableHead className="text-[9px] font-black uppercase tracking-widest text-slate-400">User</TableHead>
                      <TableHead className="text-[9px] font-black uppercase tracking-widest text-slate-400">Message</TableHead>
                      <TableHead className="text-[9px] font-black uppercase tracking-widest text-slate-400">Status</TableHead>
                      <TableHead className="text-[9px] font-black uppercase tracking-widest text-slate-400">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {loadingQueries ? (
                      <TableRow><TableCell colSpan={5} className="h-32 text-center"><Loader2 className="animate-spin mx-auto text-primary" /></TableCell></TableRow>
                    ) : paymentQueries?.length === 0 ? (
                      <TableRow><TableCell colSpan={5} className="h-32 text-center text-slate-400">No payment queries found.</TableCell></TableRow>
                    ) : paymentQueries?.filter(q => q.name?.toLowerCase().includes(searchTerm.toLowerCase())).map((query: any) => (
                      <TableRow key={query.id} className="hover:bg-slate-50/50 transition-colors">
                        <TableCell className="text-xs font-medium">
                          {query.createdAt?.toDate ? query.createdAt.toDate().toLocaleDateString() : 'Pending'}
                        </TableCell>
                        <TableCell className="text-xs font-bold text-secondary">{query.name}<br/><span className="text-[9px] font-normal text-slate-400">{query.email}</span></TableCell>
                        <TableCell className="text-xs text-slate-500 italic">{query.query}</TableCell>
                        <TableCell>
                          <Badge className={`text-[8px] font-black uppercase ${query.status === 'resolved' ? 'bg-emerald-500' : 'bg-orange-500'}`}>
                            {query.status || 'open'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button size="sm" variant="ghost" className="h-8 rounded-lg text-primary hover:bg-primary/5">
                            <MessageSquare size={14} className="mr-2" /> Answer
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Accountability Footer */}
        <div className="flex items-center justify-center gap-2 py-8 opacity-50">
          <ShieldCheck size={14} className="text-primary" />
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Secured Admin Environment • Smt. Revathi Kamath Initiative</p>
        </div>
      </div>
    </main>
  );
}
