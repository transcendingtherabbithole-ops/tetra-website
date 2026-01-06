
import { NextResponse } from 'next/server';

export async function POST(req: Request){
  // Placeholder: Wire to Mailchimp/ConvertKit by setting env vars and fetch there.
  // For now, we reply OK so the UI works during demo.
  try{
    const { email } = await req.json();
    if(!email || !String(email).includes('@')){
      return NextResponse.json({ ok:false, error:'Invalid email' }, { status: 400 });
    }
    // TODO: integrate Mailchimp via API key & audience id
    return NextResponse.json({ ok:true });
  }catch(err:any){
    return NextResponse.json({ ok:false, error: 'Subscription failed' }, { status: 500 });
  }
}
