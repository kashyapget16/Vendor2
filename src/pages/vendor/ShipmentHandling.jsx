import React, { useState } from 'react';
import { useMockData } from '../../context/MockDataContext';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../../components/ui/Table';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { Truck } from 'lucide-react';

export default function ShipmentHandling() {
  const { user, pos, shipments, setData } = useMockData();
  const vendorPOs = pos.filter(p => p.vendorId === user.vendorId && (p.status === 'Accepted' || p.status === 'Fulfilled'));
  
  const [showAdd, setShowAdd] = useState(false);
  const [newShipment, setNewShipment] = useState({ poId: '', tracking: '', carrier: '' });

  const vendorShipments = shipments.filter(s => vendorPOs.some(p => p.id === s.poId));

  const handleDispatch = () => {
    if (!newShipment.poId || !newShipment.tracking || !newShipment.carrier) {
      alert("Fill all fields");
      return;
    }
    
    setData(prev => ({
      ...prev,
      shipments: [...prev.shipments, {
        ...newShipment,
        id: 'sh' + Date.now(),
        status: 'In Transit',
        date: new Date().toISOString().split('T')[0]
      }]
    }));
    
    setNewShipment({ poId: '', tracking: '', carrier: '' });
    setShowAdd(false);
  };

  const markDelivered = (id) => {
    setData(prev => ({
      ...prev,
      shipments: prev.shipments.map(s => s.id === id ? { ...s, status: 'Delivered' } : s)
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Shipment Handling</h1>
        <Button onClick={() => setShowAdd(!showAdd)}>
          <Truck className="mr-2 h-4 w-4" /> Dispatch Shipment
        </Button>
      </div>

      {showAdd && (
        <Card className="animate-in fade-in slide-in-from-top-4">
          <CardHeader>
            <CardTitle>Dispatch Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <select 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                value={newShipment.poId}
                onChange={e => setNewShipment({...newShipment, poId: e.target.value})}
              >
                <option value="">Select PO...</option>
                {vendorPOs.map(p => (
                  <option key={p.id} value={p.id}>{p.poNumber}</option>
                ))}
              </select>
              <Input 
                placeholder="Tracking Number" 
                value={newShipment.tracking}
                onChange={e => setNewShipment({...newShipment, tracking: e.target.value})}
              />
              <Input 
                placeholder="Carrier (e.g. FedEx)" 
                value={newShipment.carrier}
                onChange={e => setNewShipment({...newShipment, carrier: e.target.value})}
              />
            </div>
            <div className="flex justify-end">
              <Button onClick={handleDispatch}>Confirm Dispatch</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Shipment History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>PO Number</TableHead>
                <TableHead>Tracking #</TableHead>
                <TableHead>Carrier</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vendorShipments.map((shipment) => (
                <TableRow key={shipment.id}>
                  <TableCell>{vendorPOs.find(p => p.id === shipment.poId)?.poNumber}</TableCell>
                  <TableCell className="font-medium">{shipment.tracking}</TableCell>
                  <TableCell>{shipment.carrier}</TableCell>
                  <TableCell>
                    {shipment.status === 'In Transit' 
                      ? <Badge variant="warning">In Transit</Badge> 
                      : <Badge variant="success">Delivered</Badge>}
                  </TableCell>
                  <TableCell className="text-right">
                    {shipment.status === 'In Transit' && (
                      <Button size="sm" variant="outline" onClick={() => markDelivered(shipment.id)}>
                        Mark Delivered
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
