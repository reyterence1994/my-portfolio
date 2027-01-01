import { Layout, WRAP } from '../components/Layout';

export function NotFound() {
  return (
    <Layout>
      <section className={`${WRAP} py-20`}>
        <h1 className="text-5xl font-bold">This page isn't here</h1>
        <p className="mt-5 text-xl text-soft">The address may have changed or been typed wrong.</p>
        <p className="mt-8"><a href="/" className="font-semibold text-blue underline">Go to the main page</a></p>
      </section>
    </Layout>
  );
}
