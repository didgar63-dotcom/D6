import { v4 as uuidv4 } from 'uuid'
export const bookings = []

export function inferIntent(text=''){ 
  const t = (text||'').toLowerCase()
  if(t.includes('کولر')||t.includes('ac')) return { intent:'ac_repair', base:700000 }
  if(t.includes('پکیج')) return { intent:'boiler_repair', base:800000 }
  if(t.includes('لباس')) return { intent:'washing_machine', base:600000 }
  return { intent:'general', base:450000 }
}

export function createBooking({ customer_id='anon', text='', location={city:'تهران'}, preferred_time } = {}){
  const { intent, base } = inferIntent(text)
  const id = uuidv4()
  const b = { id, customer_id, text, intent, location, preferred_time: preferred_time || 'هر زمان', status:'requested', price:base, escrow_status:'pending', created_at: new Date().toISOString() }
  bookings.unshift(b)
  return b
}
