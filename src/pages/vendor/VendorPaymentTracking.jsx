import React from 'react';
import { useMockData } from '../../context/MockDataContext';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../../components/ui/Table';
import { Badge } from '../../components/ui/Badge';

export default function VendorPaymentTracking() {
  const { user, invoices, payments } = useMockData();
  
  const vendorInvoices = invoices.filter(i => i.vendorId === user.vendorId);
  const vendorPayments = payments.filter(p => vendorInvoices.some(i => i.id === p.invoiceId));

  const getInvoicePaymentStatus = (invoice) => {
    if (invoice.status !== 'Approved') return <Badge variant="secondary">N/A</Badge>;
    const hasPayment = vendorPayments.some(p => p.invoiceId === invoice.id);
    if (hasPayment) return <Badge variant="success">Paid</Badge>;
    return <Badge variant="warning">Pending Payment</Badge>;
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Payment Tracking</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Invoice Payment Status</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice #</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Invoice Date</TableHead>
                <TableHead>Invoice Status</TableHead>
                <TableHead className="text-right">Payment Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vendorInvoices.map((inv) => (
                <TableRow key={inv.id}>
                  <TableCell className="font-medium">{inv.invoiceNumber}</TableCell>
                  <TableCell>${inv.amount.toFixed(2)}</TableCell>
                  <TableCell>{inv.date}</TableCell>
                  <TableCell>
                    {inv.status === 'Approved' ? <Badge variant="success">Approved</Badge> 
                     : inv.status === 'Rejected' ? <Badge variant="destructive">Rejected</Badge>
                     : <Badge variant="warning">Pending</Badge>}
                  </TableCell>
                  <TableCell className="text-right">{getInvoicePaymentStatus(inv)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Payment History</CardTitle>
        </CardHeader>
        <CardContent>
          {vendorPayments.length === 0 ? (
             <div className="text-center py-8 text-slate-500">No payments received yet.</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Payment Reference</TableHead>
                  <TableHead>Invoice #</TableHead>
                  <TableHead>Date Received</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {vendorPayments.map(p => {
                  const inv = vendorInvoices.find(i => i.id === p.invoiceId);
                  return (
                    <TableRow key={p.id}>
                      <TableCell className="font-medium">{p.id}</TableCell>
                      <TableCell>{inv?.invoiceNumber}</TableCell>
                      <TableCell>{p.date}</TableCell>
                      <TableCell className="text-right text-green-600 font-semibold">+${p.amount.toFixed(2)}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
