import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Logo }          from '../ui/Logo'
import { StepVehicle }  from './StepVehicle'
import { StepDates }    from './StepDates'
import { StepDetails }  from './StepDetails'
import { SuccessScreen } from './SuccessScreen'
import { durDays, advDays, fmtDate, tripsNum, tripsAge } from '../../utils/dates'
import { getInitials, avatarColor } from '../../utils/avatar'
import { loadDB, saveDB } from '../../utils/storage'
import { getCurrentCustomer, incrementCustomerBookings, tripsValueFromCount, signOutCustomer } from '../../utils/customerAuth'
import { SEED } from '../../constants/seed'

const STEP_LABELS = ['Choose your vehicle', 'Select dates', 'Confirm & submit']

export function CustomerPage() {
  const navigate = useNavigate()
  const customer = getCurrentCustomer()

  const [step, setStep]  = useState(1)
  const [vehicle, setVeh] = useState(null)
  const [dates, setDates] = useState({ startDate:'', endDate:'', location:'' })
  const [notes, setNotes] = useState('')
  const [sub, setSub]    = useState(false)
  const [bid, setBid]    = useState('')

  const updateDate = (k, v) => setDates(p => ({ ...p, [k]:v }))

  async function handleSubmit() {
    if (!customer) return
    setSub(true)
    const tripsKey = tripsValueFromCount(customer.totalBookings || 0)
    const trips = tripsNum(tripsKey)
    const { age, days } = tripsAge(trips)
    const dur   = durDays(dates.startDate, dates.endDate)
    const booking = {
      id: `B-${Date.now()}`,
      source: 'Web Form',
      isNew: true,
      guest: {
        name: customer.name, initials: getInitials(customer.name), avatarColor: avatarColor(customer.name),
        email: customer.email, phone: customer.phone, license: customer.license,
        licenseState: customer.licenseState,
        accountAge: age, accountAgeDays: days, trips,
        rating: trips > 5 ? 4.5 : null, verified: true, idVerified: !!customer.license,
      },
      vehicle: { name:vehicle.name, value:vehicle.value, category:vehicle.category },
      start: fmtDate(dates.startDate), end: fmtDate(dates.endDate), duration: dur,
      advanceDays: advDays(dates.startDate),
      totalPrice: dur * vehicle.dailyRate, dailyRate: vehicle.dailyRate,
      notes, location: dates.location,
    }
    setBid(booking.id)
    const existing = loadDB() || SEED
    saveDB([...existing, booking])
    incrementCustomerBookings(customer.id)
    setSub(false)
    setStep('done')
  }

  function reset() {
    setStep(1)
    setVeh(null)
    setDates({ startDate:'', endDate:'', location:'' })
    setNotes('')
    setBid('')
  }

  function handleSignOut() {
    signOutCustomer()
    navigate('/signin', { replace: true })
  }

  if (!customer) return null

  const firstName = customer.name.split(' ')[0]

  if (step === 'done') return <SuccessScreen bookingId={bid} onNewBooking={reset} />

  return (
    <div style={{ minHeight:'100vh', background:'#f9fafb', fontFamily:'system-ui,sans-serif' }}>
      <header style={{ background:'#fff', borderBottom:'1px solid #e5e7eb', padding:'12px 24px', display:'flex', alignItems:'center', justifyContent:'space-between', position:'sticky', top:0, zIndex:10 }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <Logo size={24} />
          <span style={{ fontWeight:700, fontSize:15 }}>1Now</span>
          <span style={{ fontSize:12, color:'#9ca3af', marginLeft:4 }}>Premium Vehicle Rentals</span>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <span style={{ fontSize:12, color:'#6b7280' }}>Hi, {firstName}</span>
          <Link to="/profile" style={{ fontSize:11, fontWeight:600, color:'#374151', textDecoration:'none', border:'1px solid #e5e7eb', borderRadius:6, padding:'5px 12px' }}>
            My account
          </Link>
          <button onClick={handleSignOut} style={{ background:'none', border:'none', fontSize:11, fontWeight:600, color:'#9ca3af', cursor:'pointer' }}>
            Sign out
          </button>
        </div>
      </header>
      <div style={{ maxWidth:640, margin:'0 auto', padding:'32px 20px' }}>
        <div style={{ marginBottom:28 }}>
          <div style={{ display:'flex', gap:6, marginBottom:8 }}>
            {[1,2,3].map(n => <div key={n} style={{ flex:1, height:3, borderRadius:3, background:step>=n?'#000':'#e5e7eb', transition:'background 0.3s' }} />)}
          </div>
          <div style={{ fontSize:12, color:'#9ca3af' }}>Step {step} of 3 — {STEP_LABELS[step-1]}</div>
        </div>
        {step===1 && <StepVehicle selected={vehicle} onSelect={setVeh} onNext={() => setStep(2)} />}
        {step===2 && <StepDates vehicle={vehicle} {...dates} onChange={updateDate} onNext={() => setStep(3)} onBack={() => setStep(1)} />}
        {step===3 && (
          <StepDetails
            vehicle={vehicle}
            customer={customer}
            {...dates}
            notes={notes}
            onNotesChange={setNotes}
            onSubmit={handleSubmit}
            onBack={() => setStep(2)}
            submitting={sub}
          />
        )}
      </div>
    </div>
  )
}
