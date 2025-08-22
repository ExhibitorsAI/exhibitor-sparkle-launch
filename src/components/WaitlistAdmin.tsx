import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface WaitlistSubmission {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  showsPerYear: string;
  timestamp: string;
}

const WaitlistAdmin = () => {
  const [submissions, setSubmissions] = useState<WaitlistSubmission[]>([]);

  useEffect(() => {
    const loadSubmissions = () => {
      const stored = localStorage.getItem('waitlistSubmissions');
      if (stored) {
        setSubmissions(JSON.parse(stored));
      }
    };
    loadSubmissions();
    
    // Refresh every 5 seconds to catch new submissions
    const interval = setInterval(loadSubmissions, 5000);
    return () => clearInterval(interval);
  }, []);

  const exportToCSV = () => {
    const headers = ['First Name', 'Last Name', 'Email', 'Company', 'Shows Per Year', 'Timestamp'];
    const csvContent = [
      headers.join(','),
      ...submissions.map(sub => [
        sub.firstName,
        sub.lastName,
        sub.email,
        sub.company || '',
        sub.showsPerYear || '',
        new Date(sub.timestamp).toLocaleString()
      ].map(field => `"${field}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `waitlist-submissions-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const clearSubmissions = () => {
    if (confirm('Are you sure you want to clear all submissions?')) {
      localStorage.removeItem('waitlistSubmissions');
      setSubmissions([]);
    }
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-2xl">Waitlist Admin</CardTitle>
            <div className="space-x-2">
              <Button onClick={exportToCSV} disabled={submissions.length === 0}>
                Export CSV
              </Button>
              <Button variant="destructive" onClick={clearSubmissions} disabled={submissions.length === 0}>
                Clear All
              </Button>
            </div>
          </div>
          <p className="text-muted-foreground">
            {submissions.length} total submission{submissions.length !== 1 ? 's' : ''}
          </p>
        </CardHeader>
        
        <CardContent>
          {submissions.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No submissions yet</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Shows/Year</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {submissions.map((submission) => (
                  <TableRow key={submission.id}>
                    <TableCell>{submission.firstName} {submission.lastName}</TableCell>
                    <TableCell>{submission.email}</TableCell>
                    <TableCell>{submission.company || '-'}</TableCell>
                    <TableCell>{submission.showsPerYear || '-'}</TableCell>
                    <TableCell>{new Date(submission.timestamp).toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
      
      <div className="mt-6 p-4 bg-muted rounded-lg">
        <h3 className="font-medium mb-2">Next Steps:</h3>
        <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
          <li>Export the CSV file using the button above</li>
          <li>Open your <a href="https://forms.office.com/r/8p2RCmq6nG" target="_blank" rel="noopener noreferrer" className="text-primary underline">Microsoft Form</a></li>
          <li>Manually enter the submissions or use Power Automate to import them</li>
        </ol>
      </div>
    </div>
  );
};

export default WaitlistAdmin;