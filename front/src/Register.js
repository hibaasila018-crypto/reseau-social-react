import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erreur, setErreur] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur("");

    if (!nom || !email || !password) {
      setErreur("Tous les champs sont obligatoires.");
      return;
    }

    try {
      const res = await axios.get(`http://localhost:5000/users?email=${email}`);
      if (res.data.length > 0) {
        setErreur("Cet email est déjà utilisé.");
        return;
      }

      await axios.post("http://localhost:5000/users", { nom, email, password });
      navigate("/login");
    } catch (err) {
      setErreur("Erreur de connexion à l'API.");
    }
  };

  rreturn (
  <div className="auth-page">
    <div className="auth-card">
      <h1>Inscription</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="Nom" value={nom} onChange={(e) => setNom(e.target.value)} />
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">S'inscrire</button>
      </form>
      {erreur && <p className="erreur">{erreur}</p>}
      <p>Déjà inscrit ? <Link to="/login">Se connecter</Link></p>
    </div>
  </div>
);}