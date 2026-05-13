import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground">
      <p className="section-label">404</p>
      <h1 className="mb-4 text-5xl font-black text-primary">Página não encontrada</h1>
      <p className="mb-8 max-w-md text-muted-foreground">O endereço acessado não existe ou foi movido.</p>
      <Link className="rounded-2xl bg-primary px-6 py-4 font-black text-primary-foreground" to="/">
        Voltar para o início
      </Link>
    </main>
  );
}
