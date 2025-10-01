"use server";

import { z } from "zod";
import { generateSpidermanFanTheory } from "@/ai/flows/generate-spiderman-fan-theory";

const TheorySchema = z.object({
  topic: z.string().min(10, { message: "Please provide a more detailed topic." }),
});

export type TheoryState = {
  theory?: string;
  error?: string;
  topic?: string;
};

export async function generateTheoryAction(
  prevState: TheoryState,
  formData: FormData
): Promise<TheoryState> {
  const validatedFields = TheorySchema.safeParse({
    topic: formData.get("topic"),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.topic?.[0],
    };
  }
  
  const topic = validatedFields.data.topic;

  try {
    const result = await generateSpidermanFanTheory({ topic });
    return { theory: result.theory, topic: topic };
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
    return {
      error: `Failed to generate theory. ${errorMessage}`,
    };
  }
}
