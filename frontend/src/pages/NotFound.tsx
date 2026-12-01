import { Link } from "react-router";

function NotFound() {
  return (
    <section className="flex flex-col items-center gap-4 py-20 text-center">
      <p className="text-6xl font-bold text-indigo-600">404</p>
      <h1 className="text-2xl font-semibold">Page introuvable</h1>
      <p className="text-slate-600">La page que tu cherches n'existe pas ou a été déplacée.</p>
      <Link
        to="/"
        className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-500"
      >
        Retour à l'accueil
      </Link>
    </section>
  );
}

export default NotFound;
