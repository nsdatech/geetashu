import { handleForm } from "@/lib/form-api";
import { catalogueLeadSchema } from "@/lib/schemas";
import { CatalogueLeadModel } from "@/models";

/** Records a download. The file itself never depends on this request. */
export function POST(request: Request) {
  return handleForm(request, {
    form: "catalogue-lead",
    schema: catalogueLeadSchema,
    save: async (lead) => {
      await CatalogueLeadModel.create(lead);
      return { ok: true };
    },
  });
}
