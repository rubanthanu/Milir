import { ArrowUpRight } from 'lucide-react'
import { QuoteButton } from '../ui/QuoteButton'

export function About() {
  return (
    <section className="wrap two-column about" id="about" aria-labelledby="about-title">
      <img src="/images/proof.webp" loading="lazy" alt="A pair of hands checking a palm print beside ink swatches" width="764" height="508"/>
      <div>
        <h2 id="about-title">Milir Design, <br/>here in Jaffna.</h2>
        <p className="body-copy">We’re a graphic design and print studio in Thirunelvely. We offer photocopying and colour printing for everyday documents. We also print family photos, mugs, T-shirts, banners and ID cards.</p>
        <p className="body-copy">Have the words but no artwork yet? Send us a sketch or a reference, and we can design it with you.</p>
        <QuoteButton className="text-action" serviceId="design">Ask about graphic design <ArrowUpRight size={19}/></QuoteButton>
      </div>
    </section>
  )
}
