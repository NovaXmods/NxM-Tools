import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';

const functions = [
  { id: 'func_1', name: 'Player::getHealth', address: '0x1A4B7C', hooked: true, library: 'il2cpp.so' },
  { id: 'func_2', name: 'Player::setSpeed', address: '0x1A4D8E', hooked: false, library: 'il2cpp.so' },
  { id: 'func_3', name: 'UnityEngine.Camera::get_main', address: '0x2B1A90', hooked: true, library: 'Unity.engine.dll' },
  { id: 'func_4', name: 'Enemy::takeDamage', address: '0x1B5F2A', hooked: false, library: 'il2cpp.so' },
  { id: 'func_5', name: 'GameManager::loadScene', address: '0x2C3D45', hooked: false, library: 'Unity.engine.dll' },
  { id: 'func_6', name: 'NetworkManager::sendPacket', address: '0x1C8A9F', hooked: true, library: 'il2cpp.so' },
];

export default function AutoHookPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Auto Hooking</CardTitle>
          <CardDescription>
            Automatically hook functions within the target library (il2cpp.so or Unity engine).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Function Name</TableHead>
                  <TableHead>Address</TableHead>
                  <TableHead>Library</TableHead>
                  <TableHead className="text-right">Hook</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {functions.map((func) => (
                  <TableRow key={func.id}>
                    <TableCell>
                      <span className="font-code font-medium">{func.name}</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-code">{func.address}</Badge>
                    </TableCell>
                    <TableCell>
                       <span className="font-code text-muted-foreground">{func.library}</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Switch defaultChecked={func.hooked} aria-label={`Hook ${func.name}`} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
