import { Link } from 'react-router';
import { MainLayout } from '../components/MainLayout';

/** Served with a real 404 status by the host (dist/404.html). */
export default function NotFound() {
  return (
    <MainLayout>
      <section className="sec py-[84px]">
        <div className="shell">
          <h1 className="my-0 t-h2">Page not found.</h1>
          <p className="mt-[18px] mb-[32px] text-[20px]">
            <Link to="/">Go to the home page</Link>
          </p>
        </div>
      </section>
    </MainLayout>
  );
}
