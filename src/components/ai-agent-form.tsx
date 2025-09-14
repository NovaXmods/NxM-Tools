'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { suggestCheatMethodsAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2, BrainCircuit } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

const formSchema = z.object({
  gameEnvironmentDescription: z.string().min(1, 'Game environment description is required.'),
  targetApplicationDetails: z.string().min(1, 'Target application details are required.'),
  desiredCheatBehavior: z.string().min(1, 'Desired cheat behavior is required.'),
});

type FormValues = z.infer<typeof formSchema>;
type SuggestionOutput = {
  suggestedCheatMethods: string[];
  injectionInstructions: string;
  riskAssessment: string;
}

export function AiAgentForm() {
  const [suggestion, setSuggestion] = useState<SuggestionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      gameEnvironmentDescription: 'Unity-based mobile FPS game. Uses il2cpp. Anti-cheat detects memory scanning and signature-based hooks. Last updated 2 days ago with new encryption for network packets.',
      targetApplicationDetails: 'Android ARM64, SDK 29. App name: com.game.shooter. Uses standard Unity engine libraries.',
      desiredCheatBehavior: 'I want an aimbot that works by modifying the camera rotation to aim at the nearest enemy\'s head. It should be hard to detect.',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setSuggestion(null);
    const result = await suggestCheatMethodsAction(values);
    setIsLoading(false);

    if (result.success && result.data) {
      setSuggestion(result.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="gameEnvironmentDescription"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Game Environment Description</FormLabel>
                <FormControl>
                  <Textarea placeholder="Describe game mechanics, anti-cheat, etc." {...field} className="min-h-[100px]" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="targetApplicationDetails"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Target Application Details</FormLabel>
                <FormControl>
                  <Textarea placeholder="Architecture, SDK version, vulnerabilities..." {...field} className="min-h-[100px]" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="desiredCheatBehavior"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Desired Cheat Behavior</FormLabel>
                <FormControl>
                  <Textarea placeholder="Describe the cheat you want in plain English." {...field} className="min-h-[100px]" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} className="bg-accent text-accent-foreground hover:bg-accent/90">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <BrainCircuit className="mr-2 h-4 w-4" />
                Get Suggestions
              </>
            )}
          </Button>
        </form>
      </Form>
      {suggestion && (
        <div className="mt-8 space-y-6">
            <h3 className="text-lg font-semibold font-headline">AI Agent Analysis</h3>
            <Card>
                <CardHeader><CardTitle>Suggested Methods</CardTitle></CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                    {suggestion.suggestedCheatMethods.map((method, i) => (
                        <Badge key={i} variant="secondary" className="text-sm">{method}</Badge>
                    ))}
                </CardContent>
            </Card>
            <Card>
                <CardHeader><CardTitle>Injection Instructions</CardTitle></CardHeader>
                <CardContent>
                    <pre className="text-sm font-code whitespace-pre-wrap">{suggestion.injectionInstructions}</pre>
                </CardContent>
            </Card>
            <Card>
                <CardHeader><CardTitle>Risk Assessment</CardTitle></CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">{suggestion.riskAssessment}</p>
                </CardContent>
            </Card>
        </div>
      )}
    </>
  );
}
