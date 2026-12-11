---
title: "ML.NET trains, evaluates and serves machine-learning models in C#: a pipeline turns features into a predicted label"
minutes: 16
---

ML.NET has **5 of the final's 70 questions**. Midterm practice Q61 (in the mock lesson) asks for the name of the predicted column.

## Machine learning without leaving .NET

Slide 2: *ML.NET is Microsoft's open-source machine learning framework for .NET developers.* You **build, train, evaluate and deploy custom ML models using C# or F#**; it **runs cross-platform** (Windows, Linux, macOS) and **integrates with .NET apps, Azure, ONNX** and popular ML tooling. The notes: it is for developers *who want ML without switching to Python*.

![.NET App → ML.NET API → Model Builder / AutoML → Trained Model → Prediction Engine (W11 ML.NET, slide 2)](courses/comp4976-w11/figures/mlnet-app-flow.png)

## Six kinds of task

![ML Tasks: classification, regression, clustering, forecasting, anomaly detection (W11 ML.NET, slide 3)](courses/comp4976-w11/figures/mlnet-tasks.png)

Slide 3: **classification, regression, clustering; recommendation systems; time-series forecasting; anomaly detection.**

| Task | Predicts | Example |
|---|---|---|
| Classification | a category | spam or not spam |
| Regression | a number | a house price; a final grade |
| Clustering | groups with no labels given | customer segments |
| Recommendation | items a user may like | products |
| Forecasting | future values in a time series | next quarter's sales |
| Anomaly detection | unusual points | a fraudulent card payment |

## A pipeline from data to predictions

Slide 4: **Data → Transformations → Training → Evaluation → Deployment**, a *pipeline-based architecture*.

![Data → Transforms → Trainer → Model → Prediction Engine (W11 ML.NET, slide 4)](courses/comp4976-w11/figures/mlnet-architecture.png)

Slide 5's workflow in six steps: **load data, build pipeline, train model, evaluate, save model, use model for predictions**. The notes: *same pipeline = same results*.

![Load → Pipeline → Train → Evaluate, then Save Model → Use in app (W11 ML.NET, slide 5)](courses/comp4976-w11/figures/mlnet-workflow.png)

Data (slide 6) can be **CSV, TSV, JSON, SQL or in-memory objects**, described by a **strongly typed C# class** (the schema). Transformations include **normalization, featurization and text processing**.

![Input Data → Schema Mapping (C# class) → Transforms (normalize, featurize, tokenize) (W11 ML.NET, slide 6)](courses/comp4976-w11/figures/mlnet-data-prep.png)

## Label, features, score

![Features (X) and Label (Y) feed the ML.NET pipeline, which produces a trained model, whose output is the Score (W11 ML.NET, slide 9)](courses/comp4976-w11/figures/mlnet-label-feature-score.png)

Slide 9:

- **Label**: *the value the model is trained to predict*. A category in classification ("spam"), a number in regression (a house price).
- **Feature**: *the input variables used to make predictions*, such as size, age, text content, temperature.
- **Score**: *the model's raw output before post-processing*. In regression it is the predicted number; in classification, a probability-like value or raw margin.

In the lab, a student's attendance 92, assignment average 85, midterm 78 and study hours 12 are the **features**, the final grade column is the **label**, and the predicted final grade the model outputs for a new student is the **score**.

## Regression trainers

Slide 7's goal is a continuous value such as a house price, with common trainers SdcaRegression, FastTreeRegression and LightGbmRegression. Slide 8:

| Trainer | Best for | Implementation |
|---|---|---|
| OLS | small datasets, simple linear relationships | `OlsTrainer` |
| SDCA | large datasets, linear efficiency | `SdcaRegressionTrainer` |
| LightGBM | high accuracy on complex or tabular data | `LightGbmRegressionTrainer` |
| FastTree | non-linear relationships | `FastTreeRegressionTrainer` |
| Poisson | predicting counts or frequencies | `LbfgsPoissonRegressionTrainer` |

## Evaluate, then use

![Predictions vs Labels → Evaluation Metrics → Model Quality Report (W11 ML.NET, slide 10)](courses/comp4976-w11/figures/mlnet-evaluation.png)

Slide 10 metrics: **Accuracy, AUC, F1** (classification) and **R², RMSE** (regression), from calls such as `mlContext.MulticlassClassification.Evaluate()` or `mlContext.Regression.Evaluate()`. R² near 1 means the model explains most of the variation. RMSE is the typical error in the label's units: an RMSE of 2.1 on taxi fares means predictions are about 2.10 dollars off.

![Saved Model → Prediction Engine → App Logic (W11 ML.NET, slide 11)](courses/comp4976-w11/figures/mlnet-use-model.png)

Slide 11: **load the model with `mlContext.Model.Load()`, create a prediction engine**, and use it in APIs, desktop and mobile apps or Azure Functions, with no Python runtime.

## AutoML picks the model; ONNX and TensorFlow add deep learning

![AutoML tries multiple algorithms, tunes parameters, and outputs the best model plus code (W11 ML.NET, slide 12)](courses/comp4976-w11/figures/mlnet-automl.png)

Slide 12: **automated model selection and hyperparameter tuning**, available through the **ML.NET CLI** and **Model Builder** (Visual Studio), which **generate the training code**.

![ONNX Model and TensorFlow Model → ML.NET → Predictions (W11 ML.NET, slide 13)](courses/comp4976-w11/figures/mlnet-onnx-tensorflow.png)

Slide 13: **import pre-trained ONNX models** and **TensorFlow models**, enabling deep learning scenarios.

```quiz
[
  { "q": "What is ML.NET?", "options": ["Microsoft's open-source machine learning framework for .NET", "A Python library for .NET", "A cloud-only AI service", "A database engine"], "answer": 0, "explain": "Slide 2." },
  { "q": "Which task predicts a continuous number such as a house price?", "options": ["Regression", "Classification", "Clustering", "Anomaly detection"], "answer": 0, "explain": "Slide 7." },
  { "q": "Which task groups data without predefined labels?", "options": ["Clustering", "Regression", "Classification", "Forecasting"], "answer": 0, "explain": "No label column." },
  { "q": "What is the label?", "options": ["The value the model is trained to predict", "An input variable", "The model's raw output", "The file name of the model"], "answer": 0, "explain": "Slide 9; midterm Q61." },
  { "q": "What is the score?", "options": ["The model's raw output before post-processing", "The training accuracy", "An input column", "The number of rows"], "answer": 0, "explain": "Slide 9." },
  { "q": "Which regression trainer suits predicting counts or frequencies?", "options": ["Poisson (LbfgsPoissonRegressionTrainer)", "OLS", "FastTree", "SDCA"], "answer": 0, "explain": "Slide 8." },
  { "q": "Which metrics evaluate a regression model?", "options": ["R² and RMSE", "AUC and F1", "Accuracy only", "Precision and recall"], "answer": 0, "explain": "Slide 10." },
  { "q": "Which call loads a saved model?", "options": ["`mlContext.Model.Load()`", "`mlContext.Data.LoadFromTextFile()`", "`mlContext.Model.Fit()`", "`mlContext.Load.Model()`"], "answer": 0, "explain": "Slide 11." },
  { "q": "Where is AutoML available?", "options": ["The ML.NET CLI and Model Builder", "Only in Python", "Only in Azure ML Studio", "Only through ONNX"], "answer": 0, "explain": "Slide 12." },
  { "type": "reorder", "q": "Put slide 5's workflow in order.", "lines": ["Load data", "Build pipeline", "Train model", "Evaluate", "Save model", "Use model for predictions"], "explain": "Slide 5." },
  { "type": "match", "q": "Match each regression trainer to what it is best for.", "pairs": [["OLS", "small datasets, simple linear relationships"], ["SDCA", "large datasets, linear efficiency"], ["LightGBM", "high accuracy on complex tabular data"], ["FastTree", "non-linear relationships"]], "explain": "Slide 8." }
]
```
