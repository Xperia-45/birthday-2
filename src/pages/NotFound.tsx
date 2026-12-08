import { Link } from 'react-router-dom'
import { Divider, HeartShape, Peony } from '../components/deco/Art'
import { Petals } from '../components/fx/Atmosphere'

export default function NotFound() {
  return (
    <div className="page notfound-page">
      <div className="notfound-page__bg" aria-hidden="true">
        <Petals density="soft" count={8} />
      </div>
      <div className="shell center notfound">
        <Peony className="notfound__peony" />
        <p className="kicker">A little lost</p>
        <h1 className="display notfound__title">
          This page wandered <em>off</em>
        </h1>
        <Divider />
        <p className="lede notfound__sub">
          I looked under the balloons and behind the letter, but this one isn&rsquo;t here. Let&rsquo;s
          go back to the beginning.
        </p>
        <Link to="/" className="btn notfound__btn">
          <HeartShape fill="currentColor" /> Back home
        </Link>
      </div>
    </div>
  )
}
