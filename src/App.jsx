import { useMemo, useState } from 'react'

const PRODUCTS = [
  {
    id: 'kesar',
    name: 'Kesar Mango Box',
    label: 'Kesar Mango Box (3.2kg)',
    meta: '3.2 kg · ultra-sweet, golden',
    price: 39.99,
    thumbClass: 'thumb-kesar',
  },
  {
    id: 'banga',
    name: 'Banganapalli Mango Box',
    label: 'Banganapalli Mango Box (4kg)',
    meta: '4 kg · classic, fresh',
    price: 44.99,
    thumbClass: 'thumb-banga',
  },
]

const WHATSAPP_NUMBER = '919959799645' // +91 99597 99645

export default function App() {
  const [qty, setQty] = useState({ kesar: 0, banga: 0 })
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')

  const changeQty = (item, delta) => {
    setQty((prev) => ({
      ...prev,
      [item]: Math.max(0, prev[item] + delta),
    }))
  }

  const lines = useMemo(
    () =>
      PRODUCTS.filter((p) => qty[p.id] > 0).map((p) => ({
        ...p,
        count: qty[p.id],
        lineTotal: qty[p.id] * p.price,
      })),
    [qty]
  )

  const total = useMemo(
    () => lines.reduce((sum, l) => sum + l.lineTotal, 0),
    [lines]
  )

  const hasItems = lines.length > 0

  const whatsappUrl = useMemo(() => {
    let msg = "Hi SRJ Global Traders! 🥭 I'd like to order:\n"

    if (!hasItems) {
      msg += '(no items selected yet)\n'
    } else {
      lines.forEach((l) => {
        msg += `- ${l.label} × ${l.count} = $${l.lineTotal.toFixed(2)}\n`
      })
    }

    msg += `Total: $${total.toFixed(2)}\n`
    if (name.trim()) msg += `Name: ${name.trim()}\n`
    if (phone.trim()) msg += `Phone: ${phone.trim()}\n`
    if (notes.trim()) msg += `Notes: ${notes.trim()}\n`
    msg += '\nPayment: Cash or Zelle. Please confirm pickup details. Thank you!'

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`
  }, [lines, total, hasItems, name, phone, notes])

  return (
    <div className="wrap">
      <div className="hero">
        <div className="brand">
          <span className="dot"></span>SRJ Global Traders
        </div>
        <div className="badge-row">
          <span className="badge">Own Farm · Super Sweet</span>
          <span className="badge">Premium Indian Mangoes</span>
        </div>
        <h1>
          Banginpalli
          <br />
          <span className="accent">Kesar</span> Mangoes
        </h1>
        <p className="sub">
          Hand-picked from our own farm and brought straight to your door —
          limited stock, every box guaranteed sweet.
        </p>
        <div className="location-pill">📍 Available now in Rocky Hill</div>
      </div>

      <div className="section-label">Build Your Box</div>

      <div className="products">
        {PRODUCTS.map((product) => (
          <div className="card" key={product.id}>
            <div className={`card-thumb ${product.thumbClass}`}>🥭</div>
            <div className="card-info">
              <div className="name">{product.name}</div>
              <div className="meta">{product.meta}</div>
              <div className="price">${product.price.toFixed(2)}</div>
            </div>
            <div className="qty">
              <button
                onClick={() => changeQty(product.id, -1)}
                aria-label={`Decrease ${product.name}`}
              >
                –
              </button>
              <span className="count">{qty[product.id]}</span>
              <button
                onClick={() => changeQty(product.id, 1)}
                aria-label={`Increase ${product.name}`}
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="section-label">Your Details</div>

      <div className="form">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="phone">Phone number</label>
          <input
            type="tel"
            id="phone"
            placeholder="Your number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="notes">Pickup notes (optional)</label>
          <textarea
            id="notes"
            rows="2"
            placeholder="Preferred pickup day/time, etc."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>
      </div>

      <div className="ticket">
        <div className="ticket-title">Order Summary 🧺</div>
        <div id="ticket-lines">
          {hasItems ? (
            lines.map((l) => (
              <div className="ticket-line" key={l.id}>
                <span>
                  {l.label} × {l.count}
                </span>
                <span>${l.lineTotal.toFixed(2)}</span>
              </div>
            ))
          ) : (
            <div className="ticket-line empty">No items selected yet</div>
          )}
        </div>
        <div className="ticket-total">
          <span>Total</span>
          <span className="amt">${total.toFixed(2)}</span>
        </div>
      </div>

      <div className="cta-wrap">
        <a
          className={`cta${hasItems ? '' : ' disabled'}`}
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={!hasItems}
        >
          <span>📱</span> Order on WhatsApp
        </a>
        <p className="cta-note">
          Tap to open WhatsApp with your order pre-filled.
          <br />
          We confirm availability &amp; pickup details there.
          <br />
          Payment: Cash or Zelle (srjglobaltraders@gmail.com)
        </p>
      </div>

      <div className="footer-badges">
        <div className="fb">
          <span className="emoji">🌿</span>100% Natural
        </div>
        <div className="fb">
          <span className="emoji">🤲</span>Handpicked With Care
        </div>
        <div className="fb">
          <span className="emoji">🚜</span>Fresh From Our Farm
        </div>
        <div className="fb">
          <span className="emoji">⭐</span>Premium Quality
        </div>
      </div>

      <p className="footer-note">
        SRJ Global Traders · Premium Indian Mangoes · Limited stock available
      </p>
    </div>
  )
}
