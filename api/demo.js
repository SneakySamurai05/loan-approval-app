const {handler}=require("../demo-core.cjs");
module.exports=async (req,res)=>{
 const event={httpMethod:req.method,queryStringParameters:req.query,body:typeof req.body==="string"?req.body:JSON.stringify(req.body??null)};
 const result=await handler(event);
 for(const [name,value] of Object.entries(result.headers))res.setHeader(name,value);
 return res.status(result.statusCode).send(result.body);
};
