// Telegram webhook endpoint placeholder. Configure webhook only after deployment.
export async function POST(req){
  const update=await req.json().catch(()=>null);
  if(!update)return Response.json({ok:false},{status:400});
  // Replies and admin routing are added after Telegram admin chat ID is configured.
  return Response.json({ok:true});
}