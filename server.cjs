const http=require("node:http");const fs=require("node:fs");const path=require("node:path");const {handler}=require("./demo-core.cjs");
const html=fs.readFileSync(path.join(__dirname,"public","index.html"));
const server=http.createServer(async(req,res)=>{
 const url=new URL(req.url,"http://localhost");
 if(url.pathname==="/api/demo"){
  let body="";for await (const part of req){body+=part;if(body.length>512){res.writeHead(413);return res.end();}}
  const out=await handler({httpMethod:req.method,queryStringParameters:Object.fromEntries(url.searchParams),body});
  res.writeHead(out.statusCode,out.headers);return res.end(out.body);
 }
 if(url.pathname==="/"&&req.method==="GET"){res.writeHead(200,{"Content-Type":"text/html; charset=utf-8","X-Content-Type-Options":"nosniff","Cache-Control":"no-cache"});return res.end(html);}
 res.writeHead(404);res.end("Not found");
});server.listen(process.env.PORT||3000,"0.0.0.0");
