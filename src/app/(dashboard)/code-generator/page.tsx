import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CodeGeneratorForm } from '@/components/code-generator-form';

export default function CodeGeneratorPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">AI Code Generation Tool</CardTitle>
          <CardDescription>
            Use AI to generate a C++ code body from a function signature and a description of the desired behavior.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CodeGeneratorForm />
        </CardContent>
      </Card>
    </div>
  );
}
