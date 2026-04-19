import React, { useState } from 'react';
import { useMockData } from '../../context/MockDataContext';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import Barcode from 'react-barcode';

export default function BarcodeView() {
  const { products } = useMockData();
  const [selectedProduct, setSelectedProduct] = useState('');

  const product = products.find(p => p.id === selectedProduct);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Product Barcodes</h1>
      
      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle>Generate Barcode</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Select Product</label>
            <select 
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
            >
              <option value="">Choose a product...</option>
              {products.map(p => (
                <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
              ))}
            </select>
          </div>

          {product && (
            <div className="mt-8 border rounded-lg p-8 flex flex-col items-center justify-center bg-slate-50 space-y-4 print:bg-white print:border-none">
              <div className="text-center font-bold text-lg">{product.name}</div>
              <div className="bg-white p-4 rounded shadow-sm print:shadow-none">
                <Barcode value={product.sku} width={2} height={80} fontSize={16} />
              </div>
              <div className="text-sm text-slate-500">Category: {product.category}</div>
              
              <Button onClick={handlePrint} className="mt-4 w-full print:hidden">
                Print Barcode
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
