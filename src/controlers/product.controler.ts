import type { IncomingMessage, ServerResponse } from "http";
import { productService } from "../service/product.service";

const productHandler = (req: IncomingMessage, res: ServerResponse) => {
  const products = productService();
  const url = req.url;
  const methode = req.method;
  if (url === "/products" && methode === "GET") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Products Retrived",
        data: products,
      }),
    );
  }
};
export default productHandler;
