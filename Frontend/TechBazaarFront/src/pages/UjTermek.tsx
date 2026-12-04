import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router';
import { useProductContext } from '../contexts/ProductContext';
import '../css/ujTermek.css';

function UjTermek() {
  const [title, setTitle] = useState("");
  const navigate = useNavigate();
  const { refreshProducts } = useProductContext();

  async function handleSubmit(e: FormEvent<HTMLFormElement>){
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));

    try {
      const response = await fetch("http://127.0.0.1:8000/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          price: Number(data.price),
          seller_id: 1,
          is_sold: false,
          is_active: true,
          img: "https://placehold.co/600x400?text=Nincs+kep",
        }),
      });

      if (!response.ok) throw new Error();

      alert("Termék elmentve!");
      refreshProducts();
      navigate("/");
    } catch {
      alert("Nem sikerült elmenteni a terméket.");
    }
  }
  return (
    <section className="uj-termek-page">
      <h2>Új termék felvétele</h2>
      <form className="uj-termek-form" onSubmit={handleSubmit}>
        <label htmlFor="title">Termék neve: </label>
        <input
          id="title"
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label htmlFor="description">Leírás: </label>
        <textarea id="description" name="description" required rows={4} />

        <label htmlFor="color">Szín: </label>
        <input id="color" name="color" required />

        <label htmlFor="price">Ár (Ft): </label>
        <input id="price" name="price" type="number" min="1" step="1" required />

        <label htmlFor="condition_status">Állapot: </label>
        <select id="condition_status" name="condition_status" defaultValue="Factory New" required>
          <option value="Factory New">Újszerű</option>
          <option value="Minimal Wear">Kiváló</option>
          <option value="Field-Tested">Jó</option>
          <option value="Well-Worn">Használt</option>
          <option value="Battle-Scarred">Viseltes</option>
        </select>

        <button type="submit">Mentés</button>
      </form>
    </section>
  )
}

export default UjTermek