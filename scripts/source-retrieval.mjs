/** Retry the retrieval and exact proof together, without accepting substitutes. */
export async function retrieveChecked(label, load, verify, {attempts=3, backoff=async attempt=>new Promise(resolve=>setTimeout(resolve,800*attempt))}={}){
 let last;
 for(let attempt=1;attempt<=attempts;attempt++){
  try{return await verify(await load());}
  catch(error){last=error;if(attempt<attempts)await backoff(attempt);}
 }
 throw Error(label+' did not pass source verification after '+attempts+' attempt(s)',{cause:last});
}
