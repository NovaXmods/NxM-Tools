import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

const traceLog = `
[0.001s] Player::getHealth(instance: 0x7FFF1234) -> returns 100.0
[0.003s] Player::setSpeed(instance: 0x7FFF1234, speed: 5.0)
[0.005s] MEM_READ at 0x1A4B80 (value: 0x...FBC)
[0.012s] UnityEngine.Camera::get_main() -> returns 0x7FFF5678
[0.015s] NetworkManager::sendPacket(instance: 0x7FFF9ABC, packet_id: 3, data: [..])
[0.020s] MEM_WRITE at 0x1A4B7C (value: 90.0)
[0.021s] Player::getHealth(instance: 0x7FFF1234) -> returns 90.0
`.trim();

export default function TracerPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Tracer</CardTitle>
          <CardDescription>
            Trace function calls and memory access within the target application.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-96 w-full rounded-md border bg-muted/20 p-4">
            <pre className="text-sm font-code text-foreground">{traceLog}</pre>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
