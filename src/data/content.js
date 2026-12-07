export const OFFICIAL_PAGE_URL =
  "https://www.nvidia.com/pt-br/geforce/graphics-cards/50-series/rtx-5090/";

export const NAV_LINKS = [
  { label: "Arquitetura", href: "#power" },
  { label: "Visuais", href: "#visuals" },
  { label: "Desempenho", href: "#performance" },
  { label: "Engenharia", href: "#engineering" },
];

export const POWER_HIGHLIGHTS = [
  {
    id: "architecture",
    label: "Arquitetura",
    value: "Blackwell",
    detail: "Novos multiprocessadores otimizados para shaders neurais.",
  },
  {
    id: "transistors",
    label: "Transistores",
    countTo: 92,
    suffix: " bi",
    detail: "Uma das maiores GPUs já construídas para o consumidor.",
  },
  {
    id: "memory",
    label: "Memória GDDR7",
    countTo: 32,
    suffix: " GB",
    detail: "Interface de 512 bits para cenas e modelos gigantes.",
  },
  {
    id: "cuda",
    label: "Núcleos CUDA",
    countTo: 21760,
    detail: "Boost de 2,41 GHz sob carga de jogo.",
  },
  {
    id: "dlss",
    label: "Tensor Cores 5ª geração",
    countTo: 3352,
    suffix: " AI TOPS",
    detail: "DLSS 4 com Multi Frame Generation e suporte a FP4.",
  },
  {
    id: "raytracing",
    label: "RT Cores 4ª geração",
    countTo: 318,
    suffix: " TFLOPS",
    detail: "Ray Tracing de quarta geração, feito para Mega Geometry.",
  },
];

export const VISUAL_SCENES = [
  {
    id: "path-tracing",
    index: "01",
    title: "Path Tracing",
    text: "Cada raio de luz percorre a cena como no mundo real: rebate, difunde e preenche sombras com fidelidade física.",
    video:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260422_112520_ee819691-f2e8-4c54-bb77-3fb72c84eaa5.mp4",
  },
  {
    id: "ray-tracing",
    index: "02",
    title: "Ray Tracing",
    text: "RT Cores de quarta geração calculam reflexos, refrações e iluminação global em tempo real.",
    video:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260606_170109_f96e01a5-b0db-4274-b24d-8d97e99ec928.mp4",
  },
  {
    id: "dlss",
    index: "03",
    title: "DLSS 4",
    text: "Super Resolution, Ray Reconstruction e Multi Frame Generation: a IA reconstrói cada quadro em alta resolução.",
    video:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261118_061438_51052fca-4119-43a0-9abe-f5c9bd1dadb7.mp4",
  },
  {
    id: "neural-rendering",
    index: "04",
    title: "Neural Rendering",
    text: "Shaders neurais trazem materiais e iluminação com realismo de cinema para dentro do jogo.",
    video:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260624_052448_43259007-b7c4-4269-90bd-e3ab14e80075.mp4",
  },
];

export const SPEC_COMPARISON = [
  { id: "cuda", label: "Núcleos CUDA", unit: "", rtx5090: 21760, rtx4090: 16384 },
  { id: "ai", label: "AI TOPS", unit: "", rtx5090: 3352, rtx4090: 1321 },
  { id: "rt", label: "RT TFLOPS", unit: "", rtx5090: 318, rtx4090: 191 },
  { id: "memory", label: "Memória", unit: " GB", rtx5090: 32, rtx4090: 24 },
  { id: "bus", label: "Barramento", unit: " bits", rtx5090: 512, rtx4090: 384 },
];

export const WORKLOADS = [
  {
    id: "gaming",
    title: "Jogos de última geração",
    metric: "4K a 480 Hz",
    text: "DLSS 4 com Multi Frame Generation e Reflex 2 para path tracing em 4K com latência mínima.",
  },
  {
    id: "render",
    title: "Renderização 3D",
    metric: "318 RT TFLOPS",
    text: "RT Cores de 4ª geração aceleram viewports e renders finais com ray tracing.",
  },
  {
    id: "ai",
    title: "Inteligência artificial",
    metric: "3.352 AI TOPS",
    text: "Tensor Cores de 5ª geração com FP4 para rodar modelos de IA localmente.",
  },
  {
    id: "video",
    title: "Produção audiovisual",
    metric: "3× NVENC 9ª geração",
    text: "Exportações aceleradas e efeitos com IA no DaVinci Resolve, Premiere e mais.",
  },
  {
    id: "pro",
    title: "Cargas de trabalho profissionais",
    metric: "32 GB GDDR7",
    text: "Memória de 512 bits e Studio Drivers para cenas, datasets e projetos gigantes.",
  },
];

export const ENGINEERING_STEPS = [
  {
    id: "cooling",
    title: "Double Flow Through",
    text: "PCBs e projeto térmico avançados entregam o dobro do fluxo de ar de uma placa tradicional.",
    anchor: "fanRight",
  },
  {
    id: "fans",
    title: "Ventiladores",
    text: "Dois ventiladores empurram o ar através da placa, de ponta a ponta.",
    anchor: "fanLeft",
  },
  {
    id: "heatsink",
    title: "Câmara de vapor 3D",
    text: "Heat pipes integrados e aletas ativas aumentam o desempenho térmico.",
    anchor: "fins",
  },
  {
    id: "connector",
    title: "Conector de energia",
    text: "Um cabo PCIe Gen 5 de 600 W ou adaptador para 4× PCIe de 8 pinos.",
    anchor: "connector",
  },
  {
    id: "frame",
    title: "Estrutura metálica",
    text: "304 × 137 mm em dois slots: o cooler dual-slot de maior desempenho já criado.",
    anchor: "frame",
  },
  {
    id: "finish",
    title: "Acabamento externo",
    text: "Grafite fosco, linhas em X e a assinatura GeForce RTX iluminada.",
    anchor: "logo",
  },
];
