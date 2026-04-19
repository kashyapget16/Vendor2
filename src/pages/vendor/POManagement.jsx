import React, { useState } from 'react';
import { useMockData } from '../../context/MockDataContext';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../../components/ui/Table';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export default function POManagement() {
  const { user, pos, updatePOStatus } = useMockData();
  const [filter, setFilter] = useState('All');

  const vendorPOs = pos.filter(p => p.vendorId === user.vendorId);
  
  const filteredPOs = filter === 'All' 
    ? vendorPOs 
    : vendorPOs.filter(p => p.status === filter);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Accepted': return <Badge variant="success">Accepted</Badge>;
      case 'Pending': return <Badge variant="warning">Pending</Badge>;
      case 'Fulfilled': return <Badge variant="secondary">Fulfilled</Badge>;
      case 'Rejected': return <Badge variant="destructive">Rejected</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Purchase Orders</h1>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <CardTitle>Assigned POs</CardTitle>
          <div className="flex space-x-2">
            {['All', 'Pending', 'Accepted', 'Fulfilled', 'Rejected'].map(f => (
              <Button 
                key={f} 
                variant={filter === f ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setFilter(f)}
              >
                {f}
              </Button>
            ))}
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>PO Number</TableHead>
                <TableHead>Delivery Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPOs.map((po) => (
                <TableRow key={po.id}>
                  <TableCell className="font-medium">{po.poNumber}</TableCell>
                  <TableCell>{po.date}</TableCell>
                  <TableCell>${po.amount.toFixed(2)}</TableCell>
                  <TableCell>{getStatusBadge(po.status)}</TableCell>
                  <TableCell className="text-right space-x-2">
                    {po.status === 'Pending' && (
                      <>
                        <Button size="sm" variant="outline" className="text-green-600 border-green-200" onClick={() => updatePOStatus(po.id, 'Accepted')}>
                          Accept
                        </Button>
                        <Button size="sm" variant="outline" className="text-red-600 border-red-200" onClick={() => updatePOStatus(po.id, 'Rejected')}>
                          Reject
                        </Button>
                      </>
                    )}
                    {po.status === 'Accepted' && (
                       <Button size="sm" variant="outline" onClick={() => updatePOStatus(po.id, 'Fulfilled')}>
                         Mark Fulfilled
                       </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
