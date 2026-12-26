const crypto = require("node:crypto");
const purposes=["Personal","Home Improvement","Auto","Business","Debt Consolidation"];
function fixture(i,status,purpose,amount,income,score,riskLevel){
 return {id:"DEMO-"+String(i).padStart(3,"0"),applicantName:"Sample Applicant "+String(i),amount,income,creditScore:score,purpose,status,date:"Sample data",riskLevel,narrative:"Fictional example for portfolio demonstration; not a real application."};
}
const loans=[fixture(1,"Pending","Home Improvement",35000,95000,710,"Low"),fixture(2,"Approved","Debt Consolidation",8000,65000,780,"Low"),fixture(3,"Review","Business",55000,90000,660,"Medium"),fixture(4,"Rejected","Auto",15000,45000,580,"High")];
const reply=(statusCode,payload)=>({statusCode,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"},body:JSON.stringify(payload)});
exports.handler=async(event)=>{
 const action=event.queryStringParameters?.action;
 if(event.httpMethod==="GET"&&action==="health")return reply(200,{ok:true,demo:true});
 if(event.httpMethod==="GET"&&action==="fixtures")return reply(200,{loans});
 if(event.httpMethod==="GET"&&action==="summary")return reply(200,{summary:"This is a fictional workflow. No predictive model or real financial decision is made. The displayed example attributes are fixed sample values; review buttons only demonstrate the user interface."});
 if(event.httpMethod==="POST"&&action==="scenario"){
  if(!event.body||event.body.length>512)return reply(400,{error:"Invalid input"});
  let body;try{body=JSON.parse(event.body)}catch{return reply(400,{error:"Invalid JSON"})}
  if(!body||typeof body!=="object"||Array.isArray(body)||Object.keys(body).length!==1||!purposes.includes(body.purpose))return reply(400,{error:"Only a fictional loan purpose is accepted"});
  const loan=fixture(5,"Review",body.purpose,15000,75000,700,"Medium");
  loan.id="DEMO-"+crypto.randomUUID().slice(0,8);loan.date="Just now";
  return reply(201,{loan});
 }
 return reply(404,{error:"Not found"});
};
