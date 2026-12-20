export const project = {
  id: "01",
  title: "Online Shopping Intention Predictor",
  category: "Machine Learning · Tabular Data",
  status: "In Progress",

  description:
    "Predict purchase intention from online shopping session behavior using classification models and an interactive Streamlit application.",

  scope: [
    "Exploratory Data Analysis",
    "Data Preprocessing",
    "Model Training & Evaluation",
    "Interactive UI",
    "Cloud Deployment",
  ],

  metrics: [
    { value: "17", label: "Input Features" },
    { value: "6", label: "Planned Classifiers" },
  ],

  techStack: [
    "Python",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "XGBoost",
    "Streamlit",
    "Joblib",
    "Git",
    "GitHub",
  ],

  pipeline: [
    {
      title: "Dataset Understanding & EDA",
      description: "Explore distributions, data quality, and target balance.",
    },
    {
      title: "Data Preparation",
      description: "Identify feature types and define preprocessing.",
    },
    {
      title: "Train/Test Split",
      description: "Create a stratified holdout for evaluation.",
    },
    {
      title: "Preprocessing Pipeline",
      description: "Impute, scale, and encode features.",
    },
    {
      title: "Model Training & Comparison",
      description: "Train classifiers and compare evaluation metrics.",
    },
    {
      title: "Model Persistence",
      description: "Save fitted pipelines in trained_models.pkl.",
    },
    {
      title: "Interactive App & Deployment",
      description: "Test the Streamlit interface and publish it online.",
    },
  ],

  star: {
    situation:
      "Online shopping sessions contain behavioral signals that can help characterize purchase intention.",
    task:
      "Develop an end-to-end classification system with an accessible prediction interface.",
    action:
      "Perform EDA, build preprocessing pipelines, train classifiers, and develop the Streamlit application.",
    result:
      "Aim: deliver a tested prediction app. Add verified metrics and the deployment URL when available.",
  },

  links: {
    github: "",
    demo: "",
  },
};