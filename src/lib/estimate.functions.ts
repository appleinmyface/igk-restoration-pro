import { createServerFn } from "@tanstack/react-start";
import { estimateRequestSchema } from "./estimate-schema";
import { sendEstimateToCrm } from "./estimate.server";

export const submitEstimateRequest = createServerFn({ method: "POST" })
  .validator((data) => estimateRequestSchema.parse(data))
  .handler(async ({ data }) => {
    return sendEstimateToCrm(data);
  });
