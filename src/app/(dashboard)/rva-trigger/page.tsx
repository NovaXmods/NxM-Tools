import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Terminal } from 'lucide-react';

export default function RvaTriggerPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Server-Side RVA Trigger</CardTitle>
          <CardDescription>
            Trigger specific functions or events based on server-side Remote Virtual Address (RVA) triggers.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="rva-input">RVA Address</Label>
            <Input id="rva-input" placeholder="e.g., 0x1A4B7C" className="font-code" />
          </div>
          <Button>Trigger RVA</Button>
          <div className="mt-4 rounded-md border bg-muted/20 p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Terminal className="h-4 w-4" />
                <span>Server Log</span>
            </div>
            <pre className="mt-2 text-sm font-code text-foreground">
              [LOG] Waiting for RVA trigger...
            </pre>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
