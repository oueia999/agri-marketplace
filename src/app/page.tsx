"use client"

import { useMemo, useState } from "react"

export default function Home() {

  // 👤 USER
  const [user, setUser] = useState(null)

  // 🔐 MODAL
  const [showModal, setShowModal] = useState(false)
  const [modalType, setModalType] = useState("login")

  const [form, setForm] = useState({
    name: "",
    role: "customer",
  })

  // 🔎 FILTRO SEARCH
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("Tutte")
  const [city, setCity] = useState("Tutte")
  const [maxDistance, setMaxDistance] = useState(150)

  // 💬 CHAT (solo dopo login futura espansione)
  const [chats] = useState([])
  const [activeChat, setActiveChat] = useState(null)
  const [message, setMessage] = useState("")

  // 📦 CATEGORIES (CORRETTE E DENTRO IL COMPONENTE)
  const categories = [
    {
      name: "Animali",
      image:
        "https://images.unsplash.com/photo-1516467508483-a7212febe31a?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Frutta",
      image:
        "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Verdura",
      image:
        "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Cereali",
      image:
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop",
    },
  ]

  // 📦 LISTINGS
  const listings = [
    {
      title: "Pecore locali",
      price: "2,500 MAD",
      city: "Marrakech",
      category: "Animali",
      distance: 120,
      image:
        "https://images.unsplash.com/photo-1484557985045-edf25e08da73?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Arance fresche",
      price: "120 MAD",
      city: "Khouribga",
      category: "Frutta",
      distance: 0,
      image:
        "https://images.unsplash.com/photo-1547514701-42782101795e?q=80&w=1200&auto=format&fit=crop",
    },
  ]

  // 🔎 FILTRI REALI
  const filteredListings = useMemo(() => {
    return listings.filter((l) => {
      return (
        l.title.toLowerCase().includes(search.toLowerCase()) &&
        (category === "Tutte" || l.category === category) &&
        (city === "Tutte" || l.city === city) &&
        l.distance <= maxDistance
      )
    })
  }, [search, category, city, maxDistance])

  // 🔐 LOGIN
  const login = () => {
    if (!form.name) return
    setUser({ name: form.name, role: form.role })
    setShowModal(false)
  }

  return (
    <main className="min-h-screen bg-white">

      {/* HEADER */}
      <header className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

          <h1 className="text-2xl font-bold text-green-700">
            Agri Marketplace
          </h1>

          <div className="flex items-center gap-4">

            <button
              onClick={() => {
                setModalType("login")
                setShowModal(true)
              }}
              className="bg-green-700 text-white px-5 py-2 rounded-xl"
            >
              Pubblica annuncio
            </button>

            {!user ? (
              <button
                onClick={() => {
                  setModalType("login")
                  setShowModal(true)
                }}
                className="bg-black text-white px-5 py-2 rounded-xl"
              >
                Login
              </button>
            ) : (
              <span className="font-semibold">
                👤 {user.name}
              </span>
            )}

          </div>

        </div>
      </header>

      {/* HERO */}
      <section
        className="relative h-[450px] flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1600&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 text-center text-white px-4 max-w-3xl">

          <h2 className="text-4xl md:text-5xl font-bold">
            Compra e vendi prodotti agricoli vicino a te
          </h2>

          <p className="mt-4 text-lg text-gray-200">
            Marketplace moderno per agricoltura e allevamento
          </p>

          {/* 🔎 SEARCH CORRETTA (BIANCA + VERDE) */}
          <div className="mt-8 w-full max-w-2xl mx-auto flex gap-3">

            <input
              className="flex-1 p-4 rounded-xl bg-white text-black border border-gray-200 shadow-md outline-none"
              placeholder="Cerca prodotti agricoli, animali, frutta..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button className="bg-green-700 hover:bg-green-800 text-white px-6 py-4 rounded-xl font-semibold shadow-md">
              Cerca
            </button>

          </div>

        </div>
      </section>

      {/* FILTRI + ANNUNCI */}
      <section className="bg-gray-100 py-20">

        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-8">

          {/* FILTRI */}
          <aside className="w-full lg:w-72 bg-white rounded-3xl p-6 shadow-lg h-fit">

            <h3 className="text-2xl font-bold mb-6">Filtri</h3>

            <select
              className="w-full border p-2 mb-3 rounded-xl"
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>Tutte</option>
              <option>Animali</option>
              <option>Frutta</option>
              <option>Verdura</option>
              <option>Cereali</option>
            </select>

            <select
              className="w-full border p-2 mb-3 rounded-xl"
              onChange={(e) => setCity(e.target.value)}
            >
              <option>Tutte</option>
              <option>Casablanca</option>
              <option>Marrakech</option>
              <option>Khouribga</option>
            </select>

            <label className="block mt-2">
              Distanza: {maxDistance} km
            </label>

            <input
              type="range"
              min="0"
              max="200"
              value={maxDistance}
              onChange={(e) => setMaxDistance(Number(e.target.value))}
              className="w-full"
            />

          </aside>

          {/* ANNUNCI */}
          <div className="flex-1 grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredListings.map((l) => (
              <div
                key={l.title}
                className="bg-white rounded-2xl shadow overflow-hidden"
              >

                <img
                  src={l.image}
                  className="h-52 w-full object-cover"
                />

                <div className="p-4">

                  <h4 className="font-bold">{l.title}</h4>
                  <p className="text-gray-500">{l.city}</p>

                  <div className="flex justify-between mt-3">

                    <span className="text-green-700 font-bold">
                      {l.price}
                    </span>

                    <button className="bg-green-700 text-white px-3 py-1 rounded-xl">
                      Contatta
                    </button>

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* CATEGORIE */}
      <section className="max-w-7xl mx-auto px-4 py-20">

        <h3 className="text-3xl font-bold mb-10">Categorie</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {categories.map((c) => (
            <div
              key={c.name}
              className="rounded-3xl overflow-hidden shadow-lg hover:scale-[1.02] transition"
            >

              <img
                src={c.image}
                className="h-56 w-full object-cover"
              />

              <div className="p-5">
                <h4 className="text-xl font-semibold">{c.name}</h4>
              </div>

            </div>
          ))}

        </div>

      </section>

    </main>
  )
}