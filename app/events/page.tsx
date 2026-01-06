
export const metadata = { title: 'Events — TTRH' };

export default function EventsPage(){
  return (
    <div className="grid" style={{gap:'1rem'}}>
      <h1>Events</h1>
      <section className="card" style={{padding:'1rem'}}>
        <h2>Upcoming</h2>
        <ul>
          <li>
            <strong>TTRH Live — Tuesdays 8:00 PM CT</strong><br/>
            <a className="btn-outline" href="/sample-event.ics">Add to Calendar (.ics)</a> &nbsp; 
            <a className="btn" href="/live">Watch on /live</a>
          </li>
        </ul>
      </section>
      <section className="card" style={{padding:'1rem'}}>
        <h2>RSVP</h2>
        <p>Want a reminder? Email us with the show date and we’ll ping you:</p>
        <a className="btn" href="mailto:transcendingtherabbithole@gmail.com?subject=RSVP%20for%20TTRH%20Live">RSVP by Email</a>
      </section>
      <section className="card" style={{padding:'1rem'}}>
        <h2>Past Events</h2>
        <p className="muted">We’ll list recordings here as the library grows.</p>
      </section>
    </div>
  );
}
