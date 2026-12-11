---
title: "Mock quiz, week 11: midterm Q61, 5 ML.NET and 3 Copilot SDK questions, and an ML.NET coding question"
minutes: 20
---

The final gives **ML.NET 5** of its 70 questions; the Copilot SDK counts toward AI's 7.

## Midterm practice question 61, word for word

```quiz
[
  { "q": "61. You are training an ML.NET model using a dataset comprising multiple columns of data. What name is given to the data column that will be predicted?", "options": ["a. prediction", "b. label", "c. target", "d. feature", "e. object"], "answer": 1, "shuffle": false, "explain": "b. Slide 9: the label is the value the model is trained to predict. Lesson: ML.NET." }
]
```

## ML.NET: 5

```quiz
[
  { "q": "A bank wants to flag unusual card payments. Which ML.NET task fits?", "options": ["Anomaly detection", "Regression", "Recommendation", "Forecasting"], "answer": 0, "explain": "Slide 3." },
  { "q": "Which ML.NET feature tries many algorithms and settings and generates the training code?", "options": ["AutoML (CLI or Model Builder)", "ONNX", "PredictionEngine", "TrainTestSplit"], "answer": 0, "explain": "Slide 12." },
  { "q": "A model predicts taxi fares with RMSE 2.08. What does that mean?", "options": ["Predictions are typically about 2.08 off, in fare units", "The model is 2.08% accurate", "R² is 2.08", "It trained for 2.08 seconds"], "answer": 0, "explain": "RMSE is in the label's units." },
  { "q": "How does ML.NET use a pre-trained deep learning model?", "options": ["It imports ONNX or TensorFlow models", "It cannot", "Only through Python", "By retraining it with FastTree"], "answer": 0, "explain": "Slide 13." },
  { "type": "match", "q": "Match each term to its meaning.", "pairs": [["Label", "the value to predict"], ["Feature", "an input used to predict"], ["Score", "the model's raw output"], ["Pipeline", "transforms plus trainer, applied in order"]], "explain": "Slides 4 and 9." }
]
```

## Copilot SDK: 3

```quiz
[
  { "q": "In the slide 7 workflow, what happens right after Copilot analyzes the request?", "options": ["The agent decides which tools to use", "Results are combined", "The user submits a prompt", "The response is returned"], "answer": 0, "explain": "Then tools execute." },
  { "q": "Which is a slide 13 security practice?", "options": ["Grant tools access only to the APIs, databases and files they need", "Hard-code the API key so it cannot be lost", "Trust all user input", "Give every tool admin rights"], "answer": 0, "explain": "Least privilege." },
  { "q": "In the weather tutorial, what does `copilotClient.AsAIAgent(name, tools, instructions)` create?", "options": ["An agent that can call the registered tools", "A new GitHub repository", "A Blazor page", "A trained ML.NET model"], "answer": 0, "explain": "Then `agent.RunAsync(prompt)`." }
]
```

## Coding question: an ML.NET regression pipeline

```quiz
[
  { "type": "free", "q": "A CSV `houses.csv` has a header and columns Size, Rooms, Age, Price. Write the input class and output class, then the C# that loads the data, builds a pipeline predicting Price from the other three with the SDCA regression trainer, trains it, saves it to `model.zip`, and predicts the price of a 120-size, 3-room, 10-year-old house.", "model": "See the listing below.", "points": ["`HouseData` with `[LoadColumn(0..3)] public float` fields", "`HousePrediction` with `[ColumnName(\"Score\")] public float Price`", "`new MLContext()` and `LoadFromTextFile<HouseData>(path, hasHeader: true, separatorChar: ',')`", "`CopyColumns(\"Label\", \"Price\")` and `Concatenate(\"Features\", \"Size\", \"Rooms\", \"Age\")`", "`.Append(mlContext.Regression.Trainers.Sdca())` then `pipeline.Fit(data)`", "`mlContext.Model.Save(model, data.Schema, \"model.zip\")`", "`CreatePredictionEngine<HouseData, HousePrediction>(model).Predict(...)`"], "rows": 12, "explain": "The StudentGradePrediction lab with new names and slide 8's SDCA trainer." }
]
```

### Model answer

```csharp
using Microsoft.ML;
using Microsoft.ML.Data;

var mlContext = new MLContext(seed: 1);
IDataView data = mlContext.Data.LoadFromTextFile<HouseData>(
    "houses.csv", hasHeader: true, separatorChar: ',');

var pipeline = mlContext.Transforms.CopyColumns("Label", nameof(HouseData.Price))
    .Append(mlContext.Transforms.Concatenate("Features",
        nameof(HouseData.Size), nameof(HouseData.Rooms), nameof(HouseData.Age)))
    .Append(mlContext.Regression.Trainers.Sdca());

var model = pipeline.Fit(data);
mlContext.Model.Save(model, data.Schema, "model.zip");

var engine = mlContext.Model.CreatePredictionEngine<HouseData, HousePrediction>(model);
var result = engine.Predict(new HouseData { Size = 120, Rooms = 3, Age = 10 });
Console.WriteLine($"Predicted price: {result.Price:0}");

public class HouseData {
  [LoadColumn(0)] public float Size;
  [LoadColumn(1)] public float Rooms;
  [LoadColumn(2)] public float Age;
  [LoadColumn(3)] public float Price;     // the label
}
public class HousePrediction {
  [ColumnName("Score")] public float Price;
}
```
