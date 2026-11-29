import { headingComponents } from '#src/components/Headers';

import Introduction from './index.mdx';

const pages = (await Promise.all([
  import('./czym-jest-plec-kulturowa.mdx'),
  import('./historia.mdx'),
  import('./euforia.mdx'),
  import('./dysforia-fizyczna.mdx'),
  import('./dysforia-biochemiczna.mdx'),
  import('./dysforia-socjalna.mdx'),
  import('./dysforia-społeczna.mdx'),
  import('./dysforia-seksualna.mdx'),
  import('./dysforia-prezentatywna.mdx'),
  import('./dysforia-egzystencjonalna.mdx'),
  import('./dysforia-kontrolowana.mdx'),
  import('./syndrom-oszusta.mdx'),
  import('./czy-jestem-trans.mdx'),
  import('./diagnozowanie.mdx'),
  import('./leczenie.mdx'),
  import('./przyczyny.mdx'),
  import('./chromosomy.mdx'),
  import('./hormony.mdx'),
  import('./drugie-dojrzewanie-meskie.mdx'),
  import('./drugie-dojrzewanie-zenskie.mdx'),
  import('./czy-warto.mdx'),
  import('./zakonczenie.mdx'),
])).map(({ default: Page }) => <Page components={headingComponents} />);

export const meta = {
  key: 'fulltext',
  title: 'Biblia Dysforii Płciowej',
  description: 'Dogłębne spojrzenie na różnorodność sposobów, w jakie objawia się dysforia płciowa, i w to, co oznacza bycie osobą transpłciową.',
  url: '/pl/fulltext',
  image: '/pl/images/titlecard.png',
};

export default function Fulltext () {
  return (
    <div className="fulltext no-disclaimer">
      <Introduction components={headingComponents} />
      {pages}
    </div>
  );
}
