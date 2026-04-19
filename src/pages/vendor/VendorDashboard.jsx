import React from 'react';
import { useMockData } from '../../context/MockDataContext';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { ShoppingCart, FileText, CreditCard, Truck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';

export default function VendorDashboard() {
  const { user, pos, invoices, payments, shipments } = useMockData();
  const navigate = useNavigate();

  const vendorPOs = pos.filter(p => p.vendorId === user.vendorId);
  const vendorInvoices = invoices.filter(i => i.vendorId === user.vendorId);
  const vendorShipments = shipments.filter(s => vendorPOs.some(p => p.id === s.poId));

  const totalPOs = vendorPOs.length;
  const pendingInvoices = vendorInvoices.filter(i => i.status === 'Pending').length;
  const inTransit = vendorShipments.filter(s => s.status === 'In Transit').length;
  const paymentsDue = vendorInvoices.filter(i => i.status === 'Approved' && !payments.some(p => p.invoiceId === i.id)).length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Vendor Dashboard</h1>
        <div className="space-x-2">
          <Button variant="outline" onClick={() => navigate('/vendor/po')}>View POs</Button>
          <Button onClick={() => navigate('/vendor/invoices')}>Raise Invoice</Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Total POs</CardTitle>
            <ShoppingCart className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPOs}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Pending Invoices</CardTitle>
            <FileText className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingInvoices}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Shipments In Transit</CardTitle>
            <Truck className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inTransit}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Payments Due</CardTitle>
            <CreditCard className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{paymentsDue}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-blue-500 mr-3"></span>
                <p className="text-sm">New Purchase Order <strong>PO-1002</strong> assigned.</p>
                <span className="ml-auto text-xs text-slate-500">2h ago</span>
              </div>
              <div className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-green-500 mr-3"></span>
                <p className="text-sm">Payment released for <strong>INV-2001</strong>.</p>
                <span className="ml-auto text-xs text-slate-500">1d ago</span>
              </div>
              <div className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-yellow-500 mr-3"></span>
                <p className="text-sm">Invoice <strong>INV-2002</strong> is pending approval.</p>
                <span className="ml-auto text-xs text-slate-500">2d ago</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
