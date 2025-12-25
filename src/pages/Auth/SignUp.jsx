import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

export default function SignUp(){
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [pw,setPw] = useState("");
  const [err,setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();
  const { signup } = useAuth();

  const validateEmail = (value) => /^\S+@\S+\.\S+$/.test(value);

  const submit = async e => {
    e.preventDefault();
    setErr("");
    if (!email.trim()) return setErr("Please enter your email");
    if (!validateEmail(email)) return setErr("Please enter a valid email address");
    if (pw.length < 6) return setErr("Password must be at least 6 characters");

    setLoading(true);
    try {
      const res = await signup(email, pw, name);
      if (res.error) setErr(res.error);
      else nav("/");
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-md mx-auto p-8">
      <h2 className="text-2xl font-bold mb-4">Sign up</h2>
      <form className="flex flex-col gap-3" onSubmit={submit}>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" className="border p-2" />
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="border p-2" required />
        <input type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder="Password" className="border p-2" required />
        {err && <div className="text-red-500 text-sm">{err}</div>}
        <button disabled={loading} className="bg-blue-600 text-white p-2 rounded disabled:opacity-60">{loading ? 'Creating...' : 'Create account'}</button>
      </form>
    </div>
  );
}
