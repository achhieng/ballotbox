// THE BALLOT BOX: small fixes that belong to no other file
// Leaving the TV desk or the results closes a full-screen call at once
for(const k of['tvon','ndone','nend','go'])if(A[k])A[k]=(o=>function(...a){FSQ.length=0;if(FS)fsEnd();return o.apply(this,a)})(A[k]);
