import React, { useState } from 'react';
import { useMockData } from '../../context/MockDataContext';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../../components/ui/Card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../../components/ui/Table';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Label } from '../../components/ui/Label';
import { useNavigate } from 'react-router-dom';

export default function InvoiceSubmission() {
  const { user, pos, addInvoice } = useMockData();
  const navigate = useNavigate();

  // Can only invoice against accepted/fulfilled POs
  const availablePOs = pos.filter(p => 
    p.vendorId === user.vendorId && 
    (p.status === 'Accepted' || p.status === 'Fulfilled')
  );

  const [selectedPO, setSelectedPO] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [amount, setAmount] = useState('');
  
  const handlePOSwitch = (poId) => {
    setSelectedPO(poId);
    const po = availablePOs.find(p => p.id === poId);
    if (po) {
      setAmount(po.amount.toString());
    }
  };

  const handleSubmit = () => {
    if (!selectedPO || !invoiceNumber || !amount) {
      alert("Please fill all required fields");
      return;
    }

    addInvoice({
      invoiceNumber,
      poId: selectedPO,
      vendorId: user.vendorId,
      amount: parseFloat(amount),
      date: new Date().toISOString().split('T')[0]
    });

    navigate('/vendor/dashboard');
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Submit Invoice</h1>
      
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Invoice Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>Select Purchase Order</Label>
            <select 
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              value={selectedPO}
              onChange={(e) => handlePOSwitch(e.target.value)}
            >
              <option value="">Select PO...</option>
              {availablePOs.map(p => (
                <option key={p.id} value={p.id}>{p.poNumber} - ${p.amount.toFixed(2)}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label>Invoice Number</Label>
            <Input 
              placeholder="e.g. INV-2023-001" 
              value={invoiceNumber}
              onChange={e => setInvoiceNumber(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Amount</Label>
            <Input 
              type="number" 
              placeholder="0.00" 
              value={amount}
              onChange={e => setAmount(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Upload Supporting Documents</Label>
            <Input type="file" />
            <p className="text-xs text-muted-foreground">Attach PDF copy of the invoice.</p>
          </div>
        </CardContent>
        <CardFooter className="justify-end border-t pt-6">
          <Button variant="outline" className="mr-2" onClick={() => navigate(-1)}>Cancel</Button>
          <Button onClick={handleSubmit}>Submit Invoice</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
