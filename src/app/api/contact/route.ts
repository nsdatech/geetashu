import { contactEmail, notifySales } from "@/lib/email";
import { handleForm } from "@/lib/form-api";
import { contactMessageSchema } from "@/lib/schemas";
import { ContactMessageModel } from "@/models";

export function POST(request: Request) {
  return handleForm(request, {
    form: "contact",
    schema: contactMessageSchema,
    save: async (message) => {
      await ContactMessageModel.create(message);
      await notifySales(contactEmail(message), message.email);
      return { ok: true };
    },
  });
}
