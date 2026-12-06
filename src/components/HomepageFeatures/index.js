import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Jogos Educativos e Cognitivos',
    Svg: require('@site/static/img/mosaico-jogos.svg').default,
    description: (
      <>
        Catálogo com Quiz, Quebra-Cabeça, Palavras Cruzadas, Caça-Palavras,
        Liga-Pontos, Memória e Sequência, organizados por nível de dificuldade.
      </>
    ),
  },
  {
    title: 'Acessibilidade e Preferências Visuais',
    Svg: require('@site/static/img/mosaico-acessibilidade.svg').default,
    description: (
      <>
        Personalização sensorial com seis cores de fundo em tons suaves,
        ajuste de tamanho de texto, modo de alto contraste e níveis adaptativos
        de suporte.
      </>
    ),
  },
  {
    title: 'Painel do Aluno e Atividades',
    Svg: require('@site/static/img/mosaico-painel.svg').default,
    description: (
      <>
        Acompanhamento de atividades pendentes atribuídas por educadores,
        atalhos para os jogos mais acessados e escolha de avatares.
      </>
    ),
  },
];

function Feature({Svg, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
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
