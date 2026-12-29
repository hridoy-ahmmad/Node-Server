import type { IncomingMessage, ServerResponse } from "http";
import productHandler from "../controlers/product.controler";

const routeHandler = (req: IncomingMessage, res: ServerResponse) => {
  if (req.url === "/" && req.method === "GET") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ message: "This is root" }));
  } else if (req.url?.startsWith("/products")) {
    productHandler(req, res);
  } else {
    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ message: "this root is not defined" }));
  }
};

export default routeHandler;
