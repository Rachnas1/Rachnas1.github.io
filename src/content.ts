// Everything the site says lives in this file. Edit the text here; the layout updates itself.

export const profile = {
  name: "Rachana Sannidhi",
  intro:
    "I’m a computer science master’s student at Virginia Commonwealth University. I train and test machine learning models for images and text, and I build web interfaces in React.",
  looking:
    "Looking for internships and new-grad roles in software engineering, AI and machine learning, and data. I graduate in May 2027 and can relocate anywhere in the US.",
  // Type your email address between the quotes. While it is empty, the site shows LinkedIn as the way to reach you.
  email: "rachana.sannidhi1@gmail.com",
  linkedin: "https://www.linkedin.com/in/rachana-sannidhi-8b4938265/",
  github: "https://github.com/Rachnas1",
};

export type Bar = { label: string; value: number; text: string };
export type Visual =
  | { kind: "difference"; title: string; note: string; bars: Bar[] }
  | { kind: "pairs"; title: string; note: string; series: [string, string]; groups: { label: string; values: [number, number] }[] }
  | { kind: "flow"; title: string; note: string; steps: { name: string; detail: string }[] };

export type Project = {
  id: string;
  name: string;
  context: string;
  headline: string;
  summary: string;
  result: string[];
  method: string[];
  limits?: string[];
  tools: string[];
  visual: Visual;
  image?: { src: string; alt: string; caption: string; width: number; height: number };
  links?: { label: string; href: string }[];
};

export const featured: Project[] = [
  {
    id: "infrared",
    name: "Visible-to-infrared image translation",
    context: "Computer vision research, VCU College of Engineering, September to December 2026",
    headline: "The simpler model won: removing the GAN’s discriminator cut error by 5%",
    summary:
      "Can a model look at an ordinary street photo and predict what an infrared camera would see? I trained Pix2Pix on RoadScene, a public set of matched photo and infrared pairs, then ran controlled experiments to find out why it struggled.",
    result: [
      "A U-Net trained only on pixel error reached a mean absolute error of 0.1436, against 0.1514 for a baseline that always predicts the average infrared image.",
      "That model beat the baseline on 33 of 40 test images. The full Pix2Pix model, at its best checkpoint, only tied it.",
      "Training error kept falling while validation error rose, which is consistent with overfitting on 141 training pairs.",
    ],
    method: [
      "Matched and checked 221 image pairs, then split them 141 / 40 / 40 in blocks of neighboring frames to limit leakage.",
      "Built a U-Net generator (54.4M parameters) and a 70×70 PatchGAN discriminator in PyTorch, trained on a Colab T4 GPU.",
      "Changed one thing per experiment, chose checkpoints on validation error, and scored every model on the same test set with MAE, PSNR and SSIM.",
    ],
    limits: [
      "No model beat the average-image baseline on structural similarity (0.404 against 0.407).",
      "Each model was trained with one random seed and tested on 40 images, so small gaps are not proof.",
      "14 of the 40 test images closely resemble a training image, so the test set is not fully independent.",
      "The output is a predicted picture, not a temperature reading.",
    ],
    tools: ["Python", "PyTorch", "Pix2Pix", "U-Net", "PatchGAN", "Google Colab"],
    visual: {
      kind: "difference",
      title: "Test error compared with the average-image baseline",
      note: "Mean absolute error on 40 test images. Lower is better.",
      bars: [
        { label: "Pix2Pix, final epoch", value: 1.8, text: "1.8% worse" },
        { label: "Pix2Pix, best epoch", value: 0, text: "Same" },
        { label: "Pix2Pix, smaller U-Net", value: 2.0, text: "2.0% worse" },
        { label: "U-Net, no discriminator", value: -5.2, text: "5.2% better" },
      ],
    },
    image: {
      src: "./pix2pix-output.webp",
      alt: "Blurry grayscale image with a faint road and a regular grid texture",
      caption: "Output from an early Pix2Pix run. The photo showed two people crossing the road, and neither is recognizable here.",
      width: 553,
      height: 422,
    },
    links: [{ label: "RoadScene dataset", href: "https://github.com/hanna-xu/RoadScene" }],
  },
  {
    id: "sentiment",
    name: "Cross-domain sentiment analysis",
    context: "Natural language processing, graduate course project, December 2026",
    headline: "A 0.995 F1 score, and why I don’t take it at face value",
    summary:
      "I compared two ways to classify text as positive or negative: fine-tuning DistilBERT, and giving Qwen2.5-1.5B four labeled examples in the prompt. Both were tested on the same 200 movie reviews and 200 tweets.",
    result: [
      "Fine-tuned DistilBERT led in both domains: 0.764 against 0.718 macro F1 on reviews, and 0.995 against 0.900 on tweets.",
      "198 of the 200 test tweets contained an emoticon, so the model may have learned the emoticons rather than the language.",
      "On reviews, both models leaned negative. Qwen recognized 94% of negative reviews but only 52% of positive ones.",
    ],
    method: [
      "Fine-tuned a separate DistilBERT model for each domain, on 1,600 reviews and 8,000 tweets, with the same settings.",
      "Prompted Qwen with two positive and two negative examples taken from training data only, and checked for leaks between training and test sets.",
      "Sorted every test case into four groups by which model got it right, then read examples from each group to look for causes.",
    ],
    limits: [
      "Inputs were cut at 256 tokens. That shortened 196 of the 200 reviews for Qwen, so verdicts near the end may have been missed.",
      "With 200 test examples per domain, one example is worth half a point of accuracy.",
    ],
    tools: ["Python", "PyTorch", "Hugging Face Transformers", "DistilBERT", "Qwen2.5", "scikit-learn", "NLTK"],
    visual: {
      kind: "pairs",
      title: "Macro F1 on held-out text",
      note: "200 examples per domain. Higher is better.",
      series: ["DistilBERT, fine-tuned", "Qwen2.5-1.5B, four examples"],
      groups: [
        { label: "Movie reviews", values: [0.764, 0.718] },
        { label: "Tweets", values: [0.995, 0.9] },
      ],
    },
  },
  {
    id: "employees",
    name: "Employee management application",
    context: "Freelance front-end development, July to October 2024",
    headline: "A responsive React app for managing employee records",
    summary:
      "I built a single-page application in React 18, with shared state in Redux Toolkit, routed pages and data loaded from REST APIs.",
    result: [
      "Built reusable interface components with Material UI and styled-components.",
      "Designed responsive layouts.",
      "Used Recharts for charts.",
    ],
    method: [
      "Redux Toolkit holds shared state, so separate screens read the same data.",
      "React Router handles navigation without full page loads.",
      "REST API responses supply the data that components display.",
    ],
    tools: ["React 18", "Redux Toolkit", "Material UI", "React Router", "Recharts", "REST APIs", "JavaScript"],
    visual: {
      kind: "flow",
      title: "How data moves through the app",
      note: "",
      steps: [
        { name: "REST APIs", detail: "Send the data" },
        { name: "Redux Toolkit", detail: "Holds shared state" },
        { name: "React Router", detail: "Chooses the page" },
        { name: "Material UI", detail: "Displays it" },
      ],
    },
  },
];

export type SmallProject = { name: string; domain: string; text: string; tools: string[]; href: string; published: boolean };

// A project appears on the site only when published is true.
// Set it to true after you have run the project yourself and pushed it to GitHub at the address in href.
export const smaller: SmallProject[] = [
  {
    name: "Digit audit",
    domain: "Machine learning",
    text: "Tests how image noise affects a handwritten digit classifier. Accuracy fell from 96.2% on clean images to 80.0% at the strongest noise level.",
    tools: ["Python", "scikit-learn", "pytest"],
    href: "https://github.com/Rachnas1/digit-audit",
    published: true,
  },
  {
    name: "Grid watch",
    domain: "Data science",
    text: "Flags unusual electricity demand by comparing each hour with the same hour in earlier weeks. Runs on the Python standard library, with synthetic sample data.",
    tools: ["Python", "Time series", "Anomaly detection"],
    href: "https://github.com/Rachnas1/grid-watch",
    published: true,
  },
  {
    name: "Cited document search",
    domain: "NLP and information retrieval",
    text: "Answers questions from 2,067 passages and shows its sources. The right passage was in the top five for 91% of 8,109 test questions.",
    tools: ["Python", "BM25", "RAG", "scikit-learn"],
    href: "https://github.com/Rachnas1/cited-doc-search",
    published: false,
  },
  {
    name: "Churn prediction pipeline",
    domain: "Machine learning",
    text: "Validates data, compares models, picks a threshold and serves predictions through an API. ROC AUC was 0.845 on 1,409 held-out customers in IBM’s sample dataset.",
    tools: ["Python", "scikit-learn", "FastAPI", "pytest"],
    href: "https://github.com/Rachnas1/churn-pipeline",
    published: false,
  },
  {
    name: "Energy data pipeline",
    domain: "Data and cloud engineering",
    text: "Turns a 23,377-row energy CSV into partitioned Parquet with an AWS Lambda function, then queries it in SQL. Tested against an emulated S3, not deployed.",
    tools: ["Python", "AWS Lambda", "S3", "SQL", "DuckDB"],
    href: "https://github.com/Rachnas1/energy-data-pipeline",
    published: false,
  },
  {
    name: "Electricity dashboard",
    domain: "Data analytics",
    text: "Compares how 214 countries and territories generate electricity since 2000, with filters, rankings and CSV export.",
    tools: ["JavaScript", "SVG", "Python"],
    href: "https://github.com/Rachnas1/energy-dashboard",
    published: false,
  },
  {
    name: "Live object detection",
    domain: "Computer vision",
    text: "Finds 80 kinds of object in a webcam feed, video or photo on an ordinary CPU, using a pretrained YOLOX model and a separate evaluation script.",
    tools: ["Python", "OpenCV", "ONNX Runtime", "YOLOX"],
    href: "https://github.com/Rachnas1/live-object-detection",
    published: false,
  },
];

export const experience = [
  {
    role: "Image Processing Engineer (student worker)",
    place: "Virginia Commonwealth University, College of Engineering",
    dates: "Sep 2026 to Dec 2026",
    points: [
      "Researched visible-to-infrared image translation with Professor Nibir Dhar, from literature review through controlled experiments.",
      "Built and evaluated Pix2Pix and U-Net models in PyTorch on 221 matched image pairs.",
      "Prepared presentations on visible and infrared datasets, convolutional networks and GANs.",
    ],
  },
  {
    role: "Junior Data Scientist",
    place: "Bixcube Pvt. Ltd.",
    dates: "Oct 2024 to Oct 2025",
    points: [
      "Built web tools for internal data visualization and performance tracking with JavaScript, Recharts and REST APIs.",
      "Collected and prepared user interaction data for product decisions.",
      "Worked on backend logic that moved data into analytics and reporting features.",
    ],
  },
  {
    role: "Front-end Developer, freelance",
    place: "Employee management application",
    dates: "Jul 2024 to Oct 2024",
    points: ["Built a single-page React application with Redux Toolkit, Material UI, React Router and API integration."],
  },
];

export const education = [
  {
    degree: "MS, Computer Science",
    school: "Virginia Commonwealth University",
    dates: "Jan 2026 to May 2027 (expected)",
    detail: "Coursework includes Image Analysis, Advanced Natural Language Processing and Human-AI Interaction.",
  },
  {
    degree: "B.Tech, Electrical and Electronics Engineering",
    school: "Jawaharlal Nehru Technological University, Hyderabad",
    dates: "2020 to 2024",
    detail: "Minor in Data Science.",
  },
];

export const skills: { area: string; items: string[]; where: string }[] = [
  { area: "Programming", items: ["Python", "JavaScript", "SQL"], where: "Research, Bixcube and coursework" },
  { area: "AI and machine learning", items: ["PyTorch", "scikit-learn", "Deep learning", "CNNs", "GANs", "Model evaluation"], where: "Infrared research, Digit audit" },
  { area: "NLP", items: ["Transformers", "BERT models", "LLM prompting", "Few-shot learning", "Sentiment analysis"], where: "Sentiment analysis project" },
  { area: "Data science", items: ["Pandas", "NumPy", "Data visualization", "Statistical analysis"], where: "Bixcube, research and data science minor" },
  { area: "Web development", items: ["React", "Redux Toolkit", "Material UI", "HTML", "CSS", "REST APIs"], where: "Employee management app, Bixcube" },
  { area: "Databases", items: ["MySQL", "MongoDB"], where: "Earlier web and data work" },
  { area: "Tools", items: ["Git", "GitHub", "Google Colab"], where: "Research and personal projects" },
];

export const learning = ["AWS", "Docker", "CI/CD", "TypeScript"];

export const about = [
  "I came to computer science from electrical engineering, with a minor in data science. Before graduate school I spent a year as a junior data scientist at Bixcube, building tools that put data in front of the people who used it.",
  "At VCU I’ve focused on computer vision and language models. My recent projects share an approach: compare against a simple baseline, keep the test data separate, and read the model’s mistakes before trusting its score.",
];

export const leadership = [
  { title: "Team coordinator, Human-AI Interaction project", text: "Coordinated a three-person graduate team studying which groups of people an AI system hands over to human reviewers. I reviewed the experiments and organized the presentation and final report." },
  { title: "University-level basketball champion", text: "Competed during my undergraduate degree." },
  { title: "NSS volunteer", text: "Volunteered with the National Service Scheme, India’s student community service program." },
];
