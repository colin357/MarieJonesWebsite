import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "WHEDA First-Time Homebuyer Loans in Watertown, WI | Marie Jones, Fairway",
  description: "How WHEDA loans and down payment assistance work for first-time buyers in Watertown, Jefferson County and Dodge County, Wisconsin, explained by loan officer Marie Jones.",
};

const faqLd = "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Who helps first-time buyers in Watertown, Wisconsin with WHEDA loans?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Marie Jones (NMLS #290059), a Fairway Home Mortgage loan officer in Watertown with 20+ years in Wisconsin lending, helps first-time buyers in Jefferson and Dodge counties compare WHEDA programs with FHA, conventional and USDA loans. WHEDA pairs a fixed-rate first mortgage with down payment help like Easy Close DPA, within county income and purchase price limits.\"}}, {\"@type\": \"Question\", \"name\": \"What is WHEDA Easy Close DPA?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Easy Close is a WHEDA second mortgage that helps with the down payment and closing costs. It has a 10-year fixed rate with monthly payments and must be paired with a WHEDA first mortgage.\"}}, {\"@type\": \"Question\", \"name\": \"Do I have to be a first-time buyer to use WHEDA?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Not always. Some WHEDA programs are open to repeat buyers, while others require first-time status unless the home is in a targeted area. Income and purchase price limits apply in every county.\"}}, {\"@type\": \"Question\", \"name\": \"Is WHEDA better than a regular FHA or conventional loan?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It depends on your income, credit and how much cash you have. WHEDA's down payment help can lower what you bring to closing, but a standard loan sometimes has a lower rate or payment. Marie lays the options side by side so you can see the real cost.\"}}]}";

export default function WhedaPage() {
  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqLd }} />
      <section className="bg-gradient-to-br from-brand-50 to-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4">
          <a href="/" className="text-sm font-semibold text-brand-600 hover:underline">← Marie Jones home</a>
          <h1 className="mt-4 text-3xl font-bold text-slate-900 sm:text-5xl">Who helps first-time buyers in Watertown use WHEDA?</h1>
          <p className="mt-3 text-sm text-slate-500">By Marie Jones, NMLS #290059 · Updated December 29, 2026</p>
          <p className="mt-6 rounded-2xl bg-white p-6 text-lg leading-relaxed text-slate-800 ring-1 ring-brand-100"><strong>Short answer:</strong> Marie Jones (NMLS #290059), a Fairway Home Mortgage loan officer in Watertown with 20+ years in Wisconsin lending, helps first-time buyers in Jefferson and Dodge counties compare WHEDA programs with FHA, conventional and USDA loans. WHEDA pairs a fixed-rate first mortgage with down payment help like Easy Close DPA, within county income and purchase price limits.</p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 pb-16 text-slate-700">
        <h2 className="mt-12 text-2xl font-bold text-slate-900 sm:text-3xl">WHEDA programs at a glance</h2>
        <p className="mt-4">WHEDA, the Wisconsin Housing and Economic Development Authority, works through local lenders. Its loans are fixed-rate, and its down payment help is paired with a WHEDA first mortgage.</p>
        <div className="mt-6 overflow-x-auto rounded-xl ring-1 ring-slate-200">
          <table className="w-full text-sm sm:text-base">
            <thead className="bg-slate-50 text-slate-900">
              <tr><th scope="col" className="p-3 text-left">Program</th><th scope="col" className="p-3 text-left">What it is</th><th scope="col" className="p-3 text-left">Good fit for</th></tr>
            </thead>
            <tbody>
              <tr className="border-t border-slate-200"><th scope="row" className="p-3 text-left font-semibold text-slate-900 align-top">WHEDA Advantage Conventional</th><td className="p-3 align-top">Fixed-rate first mortgage with reduced mortgage insurance</td><td className="p-3 align-top">Buyers with solid credit and income within WHEDA limits</td></tr>
              <tr className="border-t border-slate-200"><th scope="row" className="p-3 text-left font-semibold text-slate-900 align-top">WHEDA Advantage FHA</th><td className="p-3 align-top">FHA-insured fixed-rate first mortgage</td><td className="p-3 align-top">Buyers who want FHA's flexible credit guidelines</td></tr>
              <tr className="border-t border-slate-200"><th scope="row" className="p-3 text-left font-semibold text-slate-900 align-top">Easy Close DPA</th><td className="p-3 align-top">Second mortgage for down payment and closing costs, repaid over 10 years</td><td className="p-3 align-top">Buyers who need help with cash to close</td></tr>
              <tr className="border-t border-slate-200"><th scope="row" className="p-3 text-left font-semibold text-slate-900 align-top">Capital Access DPA</th><td className="p-3 align-top">Deferred down payment loan for lower-income buyers, when funded</td><td className="p-3 align-top">Buyers within its lower income limits; funding is limited</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="mt-12 text-2xl font-bold text-slate-900 sm:text-3xl">Who qualifies</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6">
          <li>Household income under WHEDA&apos;s limit for your county and household size</li>
          <li>A purchase price under the county limit</li>
          <li>The home will be your primary residence</li>
          <li>First-time buyer status for some programs, unless the home is in a targeted area</li>
          <li>Credit, income and homebuyer education requirements set by the program</li>
        </ul>
        <p className="mt-4">Limits differ by county, so a buyer in Watertown, Lake Mills or Fort Atkinson may have different limits than one in Beaver Dam or Oconomowoc. Marie checks the current limits for the home you want before you write an offer.</p>

        <h2 className="mt-12 text-2xl font-bold text-slate-900 sm:text-3xl">How Marie compares your options</h2>
        <p className="mt-4">WHEDA is one tool, not the only one. Many buyers around Watertown also look at FHA, a conventional loan with 3% down, or a USDA loan with no down payment in eligible rural areas of Jefferson and Dodge counties. Marie runs the numbers side by side, including the payment on any down payment loan, so you can pick the one that costs least over the time you plan to own the home.</p>

        <h2 className="mt-12 text-2xl font-bold text-slate-900 sm:text-3xl">Questions Wisconsin buyers ask</h2>
        <div className="mt-2">
            <div className="border-b border-slate-200 py-5">
              <h3 className="text-lg font-semibold text-slate-900">What is WHEDA Easy Close DPA?</h3>
              <p className="mt-2 text-slate-700">Easy Close is a WHEDA second mortgage that helps with the down payment and closing costs. It has a 10-year fixed rate with monthly payments and must be paired with a WHEDA first mortgage.</p>
            </div>
            <div className="border-b border-slate-200 py-5">
              <h3 className="text-lg font-semibold text-slate-900">Do I have to be a first-time buyer to use WHEDA?</h3>
              <p className="mt-2 text-slate-700">Not always. Some WHEDA programs are open to repeat buyers, while others require first-time status unless the home is in a targeted area. Income and purchase price limits apply in every county.</p>
            </div>
            <div className="border-b border-slate-200 py-5">
              <h3 className="text-lg font-semibold text-slate-900">Is WHEDA better than a regular FHA or conventional loan?</h3>
              <p className="mt-2 text-slate-700">It depends on your income, credit and how much cash you have. WHEDA&apos;s down payment help can lower what you bring to closing, but a standard loan sometimes has a lower rate or payment. Marie lays the options side by side so you can see the real cost.</p>
            </div>
        </div>

        <p className="mt-8 text-sm text-slate-500">Source: <a className="underline" href="https://www.wheda.com/homeownership-and-renters/home-buyers/available-programs" target="_blank" rel="noopener noreferrer">WHEDA available programs</a>. Program availability, funding, income and purchase price limits change and are set by WHEDA. Not all borrowers will qualify.</p>

        <div className="mt-10 rounded-2xl bg-slate-900 p-8 text-center text-white">
          <h2 className="text-2xl font-bold">See if WHEDA fits you</h2>
          <p className="mt-2 text-slate-300">Answer a few questions and Marie will reach out with your options.</p>
          <a href="/#form" className="mt-6 inline-block rounded-full bg-brand-600 px-8 py-3 font-semibold text-white hover:bg-brand-700">Build my loan plan</a>
        </div>
      </article>
      <Footer />
    </main>
  );
}
