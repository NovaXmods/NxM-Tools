import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

const generatedEnums = `
// Generated from il2cpp.so
enum class GameState {
  MainMenu = 0,
  Loading = 1,
  InGame = 2,
  Paused = 3,
};

enum class PlayerClass {
  Warrior = 10,
  Mage = 20,
  Rogue = 30,
};
`.trim();

export default function EnumGeneratorPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Enum Generation</CardTitle>
          <CardDescription>
            Generate enums from the target library to aid in reverse engineering.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <Button>Generate from il2cpp.so</Button>
            <ScrollArea className="h-96 w-full rounded-md border bg-muted/20 p-4">
                <pre className="text-sm font-code text-foreground">{generatedEnums}</pre>
            </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
