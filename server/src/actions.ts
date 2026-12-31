import { defineAction, z, type ActionsModule } from "@hatch/space-sdk";
import * as schema from "./schema";

export const Actions = {
  submitEnquiry: defineAction({
    description:
      "Stores a contact enquiry sent through the production house website's contact form.",
    request: z.object({
      name: z.string().trim().min(1, "Please give your name.").max(120),
      email: z.string().trim().email("That email address doesn't look complete.").max(200),
      subject: z.string().trim().min(1, "Please add a subject.").max(160),
      message: z.string().trim().min(1, "Please write a message.").max(4000),
    }),
    response: z.object({ id: z.number() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const [inserted] = await db
        .insert(schema.contactEnquiries)
        .values({
          name: args.name,
          email: args.email,
          subject: args.subject,
          message: args.message,
        })
        .returning();
      if (!inserted) {
        throw new Error("Your enquiry couldn't be saved. Please try again.");
      }
      ctx.invalidateQueries();
      return { id: inserted.id };
    },
  }),
} satisfies ActionsModule;
