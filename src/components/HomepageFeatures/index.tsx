import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';
import Translate from '@docusaurus/Translate';

type FeatureItem = {
  title: ReactNode;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: <Translate id="homepage.feature.sceneLayers.title">Scene layers</Translate>,
    description: <Translate id="homepage.feature.sceneLayers.body">Compose scenes with multiple background layers and change their appearance during gameplay.</Translate>,
  },
  {
    title: <Translate id="homepage.feature.musicEditor.title">Music Editor</Translate>,
    description: <Translate id="homepage.feature.musicEditor.body">Edit and preview tracker music in MOD, XM, S3M and IT formats inside the editor.</Translate>,
  },
  {
    title: <Translate id="homepage.feature.webExport.title">Web export</Translate>,
    description: <Translate id="homepage.feature.webExport.body">Export a web ZIP with a playable GBA ROM and its browser player for static hosting.</Translate>,
  },
];

function Feature({title, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
