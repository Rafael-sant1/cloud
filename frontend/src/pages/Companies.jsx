import { useState } from "react";
import "../styles/Dashboard.css";
import "../styles/Companies.css";
import { Building2, Trash2, Eye } from "lucide-react";

const SEGMENTS = [
  "Operação logística",
  "Centro de distribuição",
  "Estoque técnico",
  "Varejo",
  "Indústria",
  "Outro",
];

function formatCnpj(v) {
  v = v.replace(/\D/g, "").slice(0, 14);
  return v
    .replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, "$1.$2.$3/$4-$5")
    .replace(/^(\d{2})(\d{3})(\d{3})(\d{4})$/, "$1.$2.$3/$4")
    .replace(/^(\d{2})(\d{3})(\d{3})$/, "$1.$2.$3")
    .replace(/^(\d{2})(\d{3})$/, "$1.$2")
    .replace(/^(\d{2})$/, "$1");
}

const INITIAL = [
  { id: 1, name: "Gestock Logística", cnpj: "12.345.678/0001-90", segment: "Operação logística", resp: "Carlos Lima", email: "carlos@gestock.com.br", obs: "", readings: 12 },
  { id: 2, name: "Empresa Alpha", cnpj: "98.765.432/0001-11", segment: "Centro de distribuição", resp: "Ana Souza", email: "ana@alpha.com.br", obs: "", readings: 7 },
  { id: 3, name: "Cliente Demonstração", cnpj: "", segment: "Estoque técnico", resp: "", email: "", obs: "Conta demo", readings: 3 },
];

export default function Companies({ setPage, goToCompany }) {
  const [companies, setCompanies] = useState(INITIAL);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ name: "", cnpj: "", segment: "", resp: "", email: "", obs: "" });
  const [success, setSuccess] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name === "cnpj" ? formatCnpj(value) : value }));
  }

  function handleAdd() {
    if (!form.name.trim()) return;
    const newC = { id: Date.now(), readings: 0, ...form, segment: form.segment || "Não definido" };
    setCompanies((prev) => [newC, ...prev]);
    setForm({ name: "", cnpj: "", segment: "", resp: "", email: "", obs: "" });
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2500);
  }

  function handleDelete(id) {
    setCompanies((prev) => prev.filter((c) => c.id !== id));
  }

  const filtered = search
    ? companies.filter(
        (c) =>
          c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.segment.toLowerCase().includes(search.toLowerCase())
      )
    : companies;

  return (
    <main className="dashboard">
      <aside className="sidebar">
        <h2>Gestock Drone</h2>
        <button onClick={() => setPage("dashboard")}>Dashboard</button>
        <button className="active">Empresas</button>
        <button onClick={() => setPage("dashboard")}>Leituras</button>
        <button onClick={() => setPage("home")}>Sair</button>
      </aside>

      <section className="dashboard-content">
        <div className="dashboard-header">
          <div>
            <span className="tag">Gerenciamento</span>
            <h1>
              Empresas <span className="count-badge">{companies.length} cadastradas</span>
            </h1>
            <p>Cadastre e gerencie as empresas vinculadas ao sistema de leitura por drone.</p>
          </div>
        </div>

        <div className="companies-layout">
          {/* ── FORMULÁRIO ── */}
          <div className="companies-form panel-box">
            <h2>Nova empresa</h2>

            <label>Razão social *</label>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Ex: Gestock Logística Ltda" />

            <label>CNPJ</label>
            <input name="cnpj" value={form.cnpj} onChange={handleChange} placeholder="00.000.000/0000-00" />

            <label>Segmento</label>
            <select name="segment" value={form.segment} onChange={handleChange}>
              <option value="">Selecione...</option>
              {SEGMENTS.map((s) => <option key={s}>{s}</option>)}
            </select>

            <label>Responsável</label>
            <input name="resp" value={form.resp} onChange={handleChange} placeholder="Nome do contato" />

            <label>E-mail</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="contato@empresa.com" />

            <label>Observação</label>
            <textarea name="obs" value={form.obs} onChange={handleChange} placeholder="Informações adicionais..." />

            <button className="btn-submit" onClick={handleAdd}>Cadastrar empresa</button>
            {success && <p className="form-success">Empresa cadastrada com sucesso!</p>}
          </div>

          {/* ── LISTAGEM ── */}
          <div className="companies-list panel-box">
            <h2>Empresas cadastradas</h2>
            <input
              className="search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar empresa..."
            />
            <table className="companies-table">
              <thead>
                <tr>
                  <th>Empresa</th>
                  <th>Segmento</th>
                  <th>Leituras</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <span className="company-name">{c.name}</span>
                      <br />
                      <span className="company-cnpj">{c.cnpj || "—"}</span>
                    </td>
                    <td className="seg-cell">{c.segment}</td>
                    <td>{c.readings}</td>
                    <td className="actions-cell">
                      <button className="icon-btn" onClick={() => goToCompany(c)} title="Ver empresa">
                        <Eye size={14} />
                      </button>
                      <button className="icon-btn danger" onClick={() => handleDelete(c.id)} title="Excluir">
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={4} className="empty-row">Nenhuma empresa encontrada.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}