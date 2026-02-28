import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-container">
      <h1>404 - Page Not Found :( </h1>
      <Link href={"/"}>
      <button>Home</button>
      </Link>
    </div>
  );
}