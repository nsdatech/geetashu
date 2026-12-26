import { notifySales, quoteEmail } from "@/lib/email";
import { handleForm } from "@/lib/form-api";
import { mergeItems } from "@/lib/quote-items";
import { quoteRequestSchema } from "@/lib/schemas";
import { CounterModel, ProductModel, QuoteRequestModel } from "@/models";

/** The first request is #1001. */
const FIRST_NUMBER = 1000;

async function nextNumber() {
  const counter = await CounterModel.findOneAndUpdate(
    { _id: "quote" },
    { $inc: { value: 1 } },
    { upsert: true, returnDocument: "after" },
  ).lean();
  if (!counter) throw new Error("No quote number");
  return FIRST_NUMBER + counter.value;
}

export function POST(request: Request) {
  return handleForm(request, {
    form: "quotes",
    schema: quoteRequestSchema,
    save: async (quote) => {
      const wanted = mergeItems(quote.items);
      const products = await ProductModel.find(
        { code: { $in: wanted.map((item) => item.code) } },
        { code: 1, seriesName: 1 },
      ).lean();
      const byCode = new Map(products.map((p) => [p.code, p]));

      const number = await nextNumber();
      await QuoteRequestModel.create({
        ...quote,
        number,
        items: wanted.map((item) => ({
          ...item,
          product: byCode.get(item.code)?._id,
        })),
      });
      await notifySales(
        quoteEmail(
          number,
          quote,
          wanted.map((item) => ({
            ...item,
            series: byCode.get(item.code)?.seriesName,
          })),
        ),
        quote.email,
      );
      return { number };
    },
  });
}
