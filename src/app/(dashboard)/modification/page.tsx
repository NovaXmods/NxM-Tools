import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function ModificationPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Modification Methods</CardTitle>
          <CardDescription>
            Implement and apply various code modification methods with precise targets.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="mod-method">Modification Method</Label>
              <Select>
                <SelectTrigger id="mod-method">
                  <SelectValue placeholder="Select a method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="smali">Smali Injection</SelectItem>
                  <SelectItem value="hex">Hex Patching</SelectItem>
                  <SelectItem value="inline">Inline Hooking</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="target-method">Target Type</Label>
              <Select>
                <SelectTrigger id="target-method">
                  <SelectValue placeholder="Select target type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tepat-sasaran">Tepat Sasaran (Precise)</SelectItem>
                  <SelectItem value="global">Global</SelectItem>
                  <SelectItem value="on-launch">On Launch</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox id="anti-forclose" />
              <Label htmlFor="anti-forclose">
                Enable Anti-Forclose (for Smali injection)
              </Label>
            </div>
          </div>
          <Button>Apply Modification</Button>
        </CardContent>
      </Card>
    </div>
  );
}
