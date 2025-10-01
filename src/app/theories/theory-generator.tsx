"use client";

import { useActionState } from "react";
import { generateTheoryAction, type TheoryState } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, Wand2, AlertTriangle, MessageSquareQuote } from "lucide-react";

const initialState: TheoryState = {};

export function TheoryGenerator() {
  const [state, formAction, isPending] = useActionState(generateTheoryAction, initialState);

  return (
    <div className="max-w-3xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline text-2xl">
            <Wand2 className="h-6 w-6 text-primary"/>
            Create a New Theory
          </CardTitle>
          <CardDescription>
            Enter a topic, character, or "what if" scenario to generate a fan theory. For example, "What if Uncle Ben had survived?"
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            <Textarea
              name="topic"
              placeholder="e.g., What if Gwen Stacy had spider-powers instead of Peter Parker?"
              rows={3}
              required
              minLength={10}
              className="text-base"
            />
            <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Generate Theory
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {state.error && (
        <Alert variant="destructive" className="mt-6">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}

      {state.theory && (
        <div className="mt-8">
          <h2 className="font-headline text-2xl font-bold mb-4 flex items-center gap-2">
            <MessageSquareQuote className="h-6 w-6 text-primary"/>
            Generated Theory
          </h2>
          <Card className="bg-primary/5">
            <CardHeader>
                <p className="text-sm italic text-muted-foreground">Based on your topic: "{state.topic}"</p>
            </CardHeader>
            <CardContent>
              <p className="text-lg leading-relaxed">{state.theory}</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
