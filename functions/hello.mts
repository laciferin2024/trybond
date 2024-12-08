import type { Context } from "@netlify/functions";
import { addOptions, allowAllOrigin } from "../utils/fc";

// netlify like
export default async (req: Request, context: Context) => {
	let res = addOptions(req);
	if (res) {
		console.log("its options!");
		return res;
	}
	res = new Response("Hello, world!");
	allowAllOrigin(res);
	return res;
};
// export const config: Config = {
//   path: ["/product/:sku", "/item/:sku"],
//   preferStatic: true
// };

// lambda like:
// export const handler = async function(event, context) {
//   return {
//     statusCode: 200,
//     body: JSON.stringify({ message: 'Hello, world!' }),
//   };
// };

// https://docs.netlify.com/functions/get-started/?fn-language=ts
