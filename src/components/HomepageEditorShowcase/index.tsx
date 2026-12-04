import type {ReactNode} from 'react';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';

type EditorCard = {
  title: ReactNode;
  description: ReactNode;
  image: string;
  alt: {id: string; message: string};
  linkText: ReactNode;
  to: string;
};

const editorCards: EditorCard[] = [
  {
    title: <Translate id="homepage.showcase.layers.title">Build with scene layers</Translate>,
    description: <Translate id="homepage.showcase.layers.body">Compose scenes with multiple backgrounds and change layers or palettes during gameplay.</Translate>,
    image: '/img/screenshots/gba-studio/scene-background-layers.png',
    alt: {id: 'homepage.showcase.layers.alt', message: 'Title scene composition and its four background layer tabs in GBA Studio'},
    linkText: <Translate id="homepage.editor.readGuide">Explore this editor</Translate>,
    to: '/docs/guides/scenes-and-layers',
  },
  {
    title: <Translate id="homepage.showcase.music.title">Edit tracker music</Translate>,
    description: <Translate id="homepage.showcase.music.body">Edit and preview MOD, XM, S3M and IT modules using the piano roll, channels and song arrangement.</Translate>,
    image: '/img/screenshots/gba-studio/music-editor-workspace.png',
    alt: {id: 'homepage.editor.music.alt', message: 'Music editor with piano roll, channels, instruments and song arrangement'},
    linkText: <Translate id="homepage.editor.readGuide">Explore this editor</Translate>,
    to: '/docs/guides/music-editor',
  },
  {
    title: <Translate id="homepage.showcase.sfx.title">Create sound effects</Translate>,
    description: <Translate id="homepage.showcase.sfx.body">Shape a waveform, preview the result and export a WAV from the SFX Generator.</Translate>,
    image: '/img/screenshots/gba-studio/sfx-editor.png',
    alt: {id: 'homepage.showcase.sfx.alt', message: 'SFX Generator with waveform, spectrum and synthesis controls'},
    linkText: <Translate id="homepage.editor.readGuide">Explore this editor</Translate>,
    to: '/docs/guides/sound-effects',
  },
];

export default function HomepageEditorShowcase(): ReactNode {
  return (
    <section className={styles.showcase} aria-labelledby="homepage-editor-showcase-title">
      <div className="container">
        <Heading as="h2" id="homepage-editor-showcase-title" className={styles.heading}>
          <Translate id="homepage.editor.heading">A closer look at the editors</Translate>
        </Heading>
        <div className={styles.grid}>
          {editorCards.map((card, index) => (
            <article className={styles.card} key={index}>
              <Link to={card.to} className={styles.imageLink}>
                <img src={card.image} alt={translate(card.alt)} className={styles.image} loading="lazy" />
              </Link>
              <div className={styles.cardBody}>
                <Heading as="h3">{card.title}</Heading>
                <p>{card.description}</p>
                <Link to={card.to} className={styles.cardLink}>
                  {card.linkText} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
