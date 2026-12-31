import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

// Enquiries sent through the site's contact form.
export const contactEnquiries = sqliteTable("contact_enquiries", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});
