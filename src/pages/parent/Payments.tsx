import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Wallet,
  CreditCard,
  CheckCircle,
  Clock,
  AlertCircle,
  Download
} from 'lucide-react';

const payments = [
  { id: '1', title: 'Scolarité - Février 2025', amount: '25,000 CFA', status: 'pending', dueDate: '15/02/2025' },
  { id: '2', title: 'Scolarité - Janvier 2025', amount: '25,000 CFA', status: 'paid', date: '10/01/2025' },
  { id: '3', title: 'Scolarité - Décembre 2024', amount: '25,000 CFA', status: 'paid', date: '05/12/2024' },
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'paid': return <CheckCircle className="h-5 w-5 text-success" />;
    case 'pending': return <Clock className="h-5 w-5 text-warning" />;
    case 'overdue': return <AlertCircle className="h-5 w-5 text-destructive" />;
    default: return <Clock className="h-5 w-5 text-muted-foreground" />;
  }
};

export default function Payments() {
  const pendingAmount = payments.filter(p => p.status === 'pending').reduce((acc, p) => acc + 25000, 0);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight">Paiements</h1>
        <p className="text-sm text-muted-foreground">
          Gérez les paiements de scolarité
        </p>
      </div>

      <Card className="shadow-sm bg-primary text-primary-foreground">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-80">Solde dû</p>
              <p className="text-2xl font-bold">{pendingAmount.toLocaleString()} CFA</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
              <Wallet className="h-6 w-6" />
            </div>
          </div>
          <Button className="w-full mt-4 bg-white text-primary hover:bg-white/90">
            <CreditCard className="h-4 w-4 mr-2" />
            Payer maintenant
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {payments.map((payment) => (
          <Card key={payment.id} className="shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {getStatusIcon(payment.status)}
                  <div>
                    <h3 className="font-semibold">{payment.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {payment.status === 'paid' ? `Payé le ${payment.date}` : `Échéance: ${payment.dueDate}`}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold">{payment.amount}</p>
                  <Badge variant={payment.status === 'paid' ? 'secondary' : 'outline'}>
                    {payment.status === 'paid' ? 'Payé' : 'En attente'}
                  </Badge>
                </div>
              </div>
              {payment.status === 'paid' && (
                <Button variant="outline" className="w-full mt-3 gap-2">
                  <Download className="h-4 w-4" />
                  Reçu
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
