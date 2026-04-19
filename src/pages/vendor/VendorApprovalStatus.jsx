import React from 'react';
import { useMockData } from '../../context/MockDataContext';
import { Button } from '../../components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card';
import { Clock, XCircle, LogOut } from 'lucide-react';

export default function VendorApprovalStatus({ vendor }) {
  const { logout } = useMockData();

  const isPending = vendor.status === 'Pending';
  const isRejected = vendor.status === 'Blacklisted' || vendor.status === 'Rejected';

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl text-center">
        <CardHeader className="pt-8">
          <div className="mx-auto mb-4 h-16 w-16 rounded-full flex items-center justify-center bg-slate-100">
            {isPending ? (
              <Clock className="h-8 w-8 text-yellow-500" />
            ) : isRejected ? (
              <XCircle className="h-8 w-8 text-red-500" />
            ) : (
              <Clock className="h-8 w-8 text-slate-500" />
            )}
          </div>
          <CardTitle className="text-2xl">
            {isPending ? 'Approval Pending' : 'Account Rejected'}
          </CardTitle>
          <CardDescription>
            {isPending
              ? 'Your registration is currently under review by our team. We will notify you once approved.'
              : 'Unfortunately, your registration could not be approved at this time.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="pb-8">
          <Button variant="outline" className="mt-4" onClick={logout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
