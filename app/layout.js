import "./globals.css";
import './fanta.css'
import Head from "./head";
import Link from "next/link";
import Cart from "@/components/Cart";
import EmailInput from "@/components/EmailInput";
import ProductsProvider from "@/context/ProductContext";
import { ProductProvider } from "@/context/ProductContext";

export const metadata = {
  title: "Miika's Store",
  description: "A super cool store for programmers and productivity fiends!",
};


export default function RootLayout({ children }) {
  return (
    <ProductsProvider>
      <html lang="en">
        <Head />
        <body >
          <div id="portal" />
          <div id="app" >
            <header>
              <div className="header-content">
                <Link href={'/'}>
                  <h1>MiikasStore</h1>
                </Link>
                <h5 className="mid-text">- Cool Things For Cool Coders -</h5>
                <Cart />
              </div>
            </header>

            <main>
              {children}
            </main>
            <div className="hr" />

            <footer>
              <div className="links-container">
                <div>
                  <h3>About me</h3>
                  <Link target="_blank" href={'https://miikaa1i.github.io/PortfolioWebsite/'}>Check This Out!</Link> 
                </div>
                <div>
                  <h3>Store</h3>
                  <Link href={'/'}>Home</Link>
                  <Link href={'/cart'}>Cart</Link>
                </div>
                <div className="email-container">
                <h5>Get a sneak peak at new additions to the store, special offers, and so much more.</h5>
                <EmailInput />
              </div>
                {/*<div>
                  <h3>Support</h3>
                  <Link href={'/Contact'}>Contact</Link>
                  <Link href={'/faq'}>FAQs</Link>
                </div>
                */}
              </div>

              <div className="socials">
                <p>© <a href="/" target="_blank">MalaikaAli</a> 2025<br />Built with NextJS & <a target="_blank">FantaCSS</a> 🔥</p>
                <div className="social-links">
                  <Link href={'https://github.com/MiikaA1i'} target="_blank"><i className="fa-brands fa-github"></i></Link>
                  <Link href={'https://www.linkedin.com/in/malaika-ali-183229298'} target="_blank"><i className="fa-brands fa-linkedin"></i></Link>
                </div>
              </div>
            </footer>
          </div>
        </body>
      </html>
    </ProductsProvider>
  );
}