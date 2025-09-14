import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AiAgentForm } from '@/components/ai-agent-form';

export default function AiAgentPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">AI Cheat Agent</CardTitle>
          <CardDescription>
            An autonomous AI agent that identifies and suggests optimal cheat methods by analyzing the game environment and target application.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AiAgentForm />
        </CardContent>
      </Card>
    </div>
  );
}
