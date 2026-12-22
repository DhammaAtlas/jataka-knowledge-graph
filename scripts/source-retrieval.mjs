/** Retry the retrieval and exact proof together, without accepting substitutes. */
export async function retrieveChecked(label, load, verify, {attempts=3, backoff=async attempt=>new Promise(resolve=>setTimeout(resolve,800*attempt))}={}){
 let last;
 for(let attempt=1;attempt<=attempts;attempt++){
  try{return await verify(await load(attempt));}
  catch(error){last=error;if(attempt<attempts)await backoff(attempt);}
 }
 throw Error(label+' did not pass source verification after '+attempts+' attempt(s)',{cause:last});
}

// Keep publisher traffic bounded as the corpus grows. Results retain input order.
export async function mapBounded(items, limit, operation){
 if(!Array.isArray(items)||!Number.isSafeInteger(limit)||limit<1)throw Error('Invalid source concurrency limit');
 const out=new Array(items.length);let cursor=0;
 await Promise.all(Array.from({length:Math.min(items.length,limit)},async()=>{
  while(cursor<items.length){const index=cursor++;out[index]=await operation(items[index],index);}
 }));
 return out;
}
