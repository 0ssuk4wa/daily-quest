export default function Card({ title, children, className = "" }) {
    return (
        <section className={`rounded border-2 border-black bg-white p-4 ${className}`}>
            {title && <h2 className="mb-3 text-lg font-bold">{title}</h2>}
            {children}
        </section>
    );
}