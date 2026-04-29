export default function Map() {
  return (
    <section style={{ padding: "0 20px 100px" }}>
      <div style={{ maxWidth: "1100px", margin: "auto" }}>
        <iframe
          title="location"
          src="https://maps.google.com/maps?q=parklands%20nairobi&t=&z=13&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="350"
          style={{ border: 0, borderRadius: "12px" }}
          loading="lazy"
        ></iframe>
      </div>
    </section>
  );
}