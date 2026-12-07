import { useRef } from "react";
import { gsap } from "../hooks/gsap";
import { useGsapContext } from "../hooks/useGsapContext";
import { WORKLOADS } from "../data/content";
import RevealText from "./RevealText";
import SpecComparisonChart from "./SpecComparisonChart";
import WorkloadIcon from "./WorkloadIcon";

function animateChartBars() {
  gsap.from(".chart__bar", {
    scaleX: 0,
    transformOrigin: "left center",
    duration: 1.6,
    ease: "expo.out",
    stagger: 0.08,
    scrollTrigger: { trigger: ".chart", start: "top 75%" },
  });

  gsap.from(".chart__value, .chart__multiplier", {
    opacity: 0,
    duration: 0.8,
    stagger: 0.05,
    delay: 0.6,
    scrollTrigger: { trigger: ".chart", start: "top 75%" },
  });
}

function animateWorkloads() {
  gsap.from(".workload", {
    opacity: 0,
    y: 50,
    duration: 1,
    ease: "power3.out",
    stagger: 0.1,
    scrollTrigger: { trigger: ".workloads", start: "top 85%" },
  });
}

export default function PerformanceSection({ reducedMotion }) {
  const sectionRef = useRef(null);

  useGsapContext(
    sectionRef,
    () => {
      if (reducedMotion) return;
      animateChartBars();
      animateWorkloads();
    },
    [reducedMotion]
  );

  return (
    <section className="section performance" id="performance" ref={sectionRef}>
      <div className="section__intro section__intro--split">
        <div>
          <p className="eyebrow">Desempenho redefinido</p>
          <RevealText
            text="Feita para cada quadro que você cria."
            accentWords={["cria."]}
            className="section__title"
            reducedMotion={reducedMotion}
          />
        </div>
        <p className="section__lede">
          Do jogo em 4K com path tracing ao modelo de IA rodando localmente: a RTX 5090 amplia
          cada recurso que importa em relação à geração anterior.
        </p>
      </div>

      <SpecComparisonChart />

      <ul className="workloads">
        {WORKLOADS.map((workload) => (
          <li className="workload" key={workload.id}>
            <WorkloadIcon name={workload.id} />
            <h3 className="workload__title">{workload.title}</h3>
            <p className="workload__metric">{workload.metric}</p>
            <p className="workload__text">{workload.text}</p>
          </li>
        ))}
      </ul>

      <p className="footnote">
        Comparação de especificações oficiais publicadas pela NVIDIA, não de desempenho em jogos.
        Nos gráficos de desempenho relativo da NVIDIA, as condições de teste são: 4K,
        configurações máximas, DLSS Super Resolution e Ray Reconstruction nas séries 40 e 50,
        Frame Generation na série 40 e Multi Frame Generation (modo 4X) na série 50. O
        desempenho real varia conforme jogo, configuração e sistema.
      </p>
    </section>
  );
}
