import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

const cppPlaceholder = `
// RE:Flex C++ Injection
#include <iostream>

void injected_function() {
    // Your custom code here
    std::cout << "Code injected successfully!" << std::endl;
}
`.trim();

export default function InjectionPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Code Injection</CardTitle>
          <CardDescription>
            Inject custom C++ code into the target application with advanced options.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="code-input">C++ Code</Label>
            <Textarea 
              id="code-input" 
              placeholder="Enter your C++ code here" 
              className="font-code min-h-[250px] bg-muted/20"
              defaultValue={cppPlaceholder}
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="sdk-version">Target SDK</Label>
              <Select defaultValue="29">
                <SelectTrigger id="sdk-version">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="19">SDK 19</SelectItem>
                  <SelectItem value="21">SDK 21</SelectItem>
                  <SelectItem value="23">SDK 23</SelectItem>
                  <SelectItem value="29">SDK 29</SelectItem>
                  <SelectItem value="34">SDK 34.04</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
                <Label>Options</Label>
                <div className='flex flex-col space-y-2 pt-2'>
                    <div className="flex items-center space-x-2">
                        <Checkbox id="floating-injection" />
                        <Label htmlFor="floating-injection">Floating Injection (Android Games)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox id="aide-cmods" defaultChecked />
                        <Label htmlFor="aide-cmods">Built-in AIDE cmods</Label>
                    </div>
                     <div className="flex items-center space-x-2">
                        <Checkbox id="anti-detect" defaultChecked />
                        <Label htmlFor="anti-detect">Advanced Anti-Detection (Unity Scan)</Label>
                    </div>
                </div>
            </div>
          </div>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
            Inject Code
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
