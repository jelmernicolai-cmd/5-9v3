export const metadata = { title: 'Contact' };
export default function Page(){
  return (
    <section className="container py-12 prose">
      <h1>Contact</h1>
      <p>Plan een demo of stel je vraag via e‑mail.</p>
      <p><a className="btn btn-primary" href="mailto:info@pharmgtn.com?subject=Demo%20aanvraag">Mail ons</a></p>
    </section>
  );
}
