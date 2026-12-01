import { useEffect, useState } from 'react'
import './App.css'

function Sapaan({ nama }) {
  return <p>Halo, {nama}</p>
}

function NamaList() {
  const nama = ['Selta', 'Jaya', 'Putra']
  return (
    <ul>
      {nama.map((n) => (
        <li key={n}>{n}</li>
      ))}
    </ul>
  )
}

function HelloButton() {
  return <button onClick={() => alert('Hello React')}>Tekan</button>
}

function Badge() {
  const [isLogin, setIsLogin] = useState(false)
  return (
    <section className="card">
      <h2>Status Login</h2>
      <p className={`badge ${isLogin ? 'ok' : 'no'}`}>
        {isLogin ? 'Sudah Login' : 'Belum Login'}
      </p>
      <button onClick={() => setIsLogin((v) => !v)}>Toggle Login</button>
    </section>
  )
}

function UserCard() {
  const [user, setUser] = useState({ nama: 'Selta', email: 'selta@mail.com' })
  return (
    <section className="card">
      <h2>Data User</h2>
      <p><strong>Nama:</strong> {user.nama}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <button onClick={() => setUser((u) => ({ ...u, nama: 'Jaya' }))}>
        Ubah Nama
      </button>
    </section>
  )
}

export default function App() {
  useEffect(() => {
    document.title = 'Belajar React'
  }, [])

  return (
    <main>
      <section className="card">
        <h1>Daftar Nama</h1>
        <Sapaan nama="Selta" />
        <NamaList />
        <HelloButton />
      </section>
      <Badge />
      <UserCard />
    </main>
  )
}
