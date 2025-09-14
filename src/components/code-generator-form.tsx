'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { generateCodeAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

const formSchema = z.object({
  functionSignature: z.string().min(1, 'Function signature is required.'),
  description: z.string().min(1, 'Description is required.'),
});

type FormValues = z.infer<typeof formSchema>;

export function CodeGeneratorForm() {
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      functionSignature: 'void modify_player_speed(float* speed)',
      description: 'If the player\'s current speed is greater than 10.0, set it to 10.0. Otherwise, multiply it by 1.5.',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setGeneratedCode(null);
    const result = await generateCodeAction(values);
    setIsLoading(false);

    if (result.success && result.data) {
      setGeneratedCode(result.data.code);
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
            name="functionSignature"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Function Signature (C++)</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., void GetPlayerHealth(void* player)" {...field} className="font-code" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Desired Behavior</FormLabel>
                <FormControl>
                  <Textarea placeholder="Describe what the function should do..." {...field} className="min-h-[100px]" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Code
              </>
            )}
          </Button>
        </form>
      </Form>
      {generatedCode && (
        <div className="mt-8">
            <h3 className="text-lg font-semibold font-headline mb-2">Generated Code</h3>
            <ScrollArea className="h-80 w-full rounded-md border bg-muted/20 p-4">
              <pre className="text-sm font-code text-foreground whitespace-pre-wrap">{generatedCode}</pre>
            </ScrollArea>
        </div>
      )}
    </>
  );
}
