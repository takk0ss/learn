---
title: "The ML.NET labs: a FastTree pipeline that predicts final grades, and the mlnet CLI's AutoML that finds a taxi-fare model in 60 seconds"
minutes: 16
---

## The data: four features and a label

`student-grades.csv` has 66 rows:

```
Attendance,AssignmentAverage,Midterm,StudyHours,FinalGrade
95,88,84,10,87
92,79,76,6,78
```

Two classes describe the input and the output (packages: `Microsoft.ML`, plus `Microsoft.ML.FastTree` for the trainer):

```csharp
public class StudentData {
  [LoadColumn(0)] public float Attendance;
  [LoadColumn(1)] public float AssignmentAverage;
  [LoadColumn(2)] public float Midterm;
  [LoadColumn(3)] public float StudyHours;
  [LoadColumn(4)] public float FinalGrade;      // the label
}

public class GradePrediction {
  [ColumnName("Score")]                          // the regression output
  public float PredictedGrade;
}
```

`[LoadColumn(n)]` maps a CSV column (zero-based) to a field. ML.NET works with `float`. `[ColumnName("Score")]` binds the trainer's **Score** column to a readable name.

## Load, build the pipeline, train, save

```csharp
MLContext mlContext = new MLContext(seed: 1);          // seed: same results each run

IDataView data = mlContext.Data.LoadFromTextFile<StudentData>(
    dataPath, hasHeader: true, separatorChar: ',');

var pipeline =
    mlContext.Transforms.CopyColumns("Label", nameof(StudentData.FinalGrade))
    .Append(mlContext.Transforms.Concatenate("Features",
        nameof(StudentData.Attendance), nameof(StudentData.AssignmentAverage),
        nameof(StudentData.Midterm),    nameof(StudentData.StudyHours)))
    .Append(mlContext.Regression.Trainers.FastTree());

var model = pipeline.Fit(data);                          // train
mlContext.Model.Save(model, data.Schema, modelPath);     // StudentGradeModel.zip
```

- **`MLContext`** is the starting point for everything: data, transforms, trainers, evaluation, models.
- **`IDataView`** is ML.NET's table of data.
- Trainers read two fixed column names: **`Label`** (what to predict) and **`Features`** (one vector of inputs). `CopyColumns` makes the label; `Concatenate` joins the four inputs into the feature vector.
- **`Fit`** trains and returns the model; **`Model.Save`** writes it to a `.zip`.

## Evaluate on data the model has not seen

```csharp
var split = mlContext.Data.TrainTestSplit(data, testFraction: 0.2);  // 80/20
var testModel = pipeline.Fit(split.TrainSet);
var predictions = testModel.Transform(split.TestSet);
var metrics = mlContext.Regression.Evaluate(predictions);
Console.WriteLine($"R²: {metrics.RSquared:0.00}");
Console.WriteLine($"RMSE: {metrics.RootMeanSquaredError:0.00}");
```

With 66 rows and `testFraction: 0.2`, about 13 rows are held back and 53 train the model. Testing on the training rows would overstate quality, as a student marking their own homework would.

## Load the saved model and predict

```csharp
DataViewSchema schema;
var loadedModel = mlContext.Model.Load(modelPath, out schema);
var predictor = mlContext.Model.CreatePredictionEngine<StudentData, GradePrediction>(loadedModel);

var prediction = predictor.Predict(new StudentData {
  Attendance = 92, AssignmentAverage = 85, Midterm = 78, StudyHours = 12 });
Console.WriteLine($"Predicted Final Grade: {prediction.PredictedGrade:0.0}");
```

**`CreatePredictionEngine<TIn, TOut>`** predicts one row at a time. The input object leaves `FinalGrade` unset: that is what the model supplies.

## AutoML from the command line

```bash
dotnet tool install -g mlnet-osx-arm64     # mlnet-win-x64, mlnet-linux-x64, ...
mlnet regression --dataset "taxi-fare-train.csv" --label-col 6 \
  --has-header true --name TaxiFareModel --train-time 60
```

| Option | Meaning |
|---|---|
| `regression` | the ML task (the CLI also offers classification, image classification, forecasting, recommendation) |
| `--dataset` | the training file |
| `--label-col 6` | the label is the **seventh** column, `fare_amount` (zero-based index) |
| `--has-header true` | the first row holds column names |
| `--name` | the name of the generated project and model |
| `--train-time 60` | seconds to spend trying models; larger datasets need longer |

The run explored 42 models in about 16 seconds. The best was **FastTreeRegression with R² 0.9510 and RMS-loss 2.08**, ahead of FastTreeTweedieRegression at 0.9444. AutoML then **generates a console project** for the best pipeline: `TaxiFareModel.mbconfig`, `TaxiFareModel.training.cs` (the pipeline code), `TaxiFareModel.consumption.cs` (the prediction code) and `TaxiFareModel.zip` (the model). `cd TaxiFareModel` then `dotnet run` predicts a sample fare. Model Builder in Visual Studio does the same through a wizard.

```quiz
[
  { "q": "Which object is the starting point for every ML.NET operation?", "options": ["`MLContext`", "`IDataView`", "`PredictionEngine`", "`ITransformer`"], "answer": 0, "explain": "`new MLContext(seed: 1)`." },
  { "q": "Which attribute maps a CSV column to a field of the input class?", "options": ["`[LoadColumn(0)]`", "`[ColumnName(\"0\")]`", "`[Column(0)]`", "`[CsvIndex(0)]`"], "answer": 0, "explain": "Zero-based." },
  { "q": "What does `Concatenate(\"Features\", ...)` do in the pipeline?", "options": ["Joins the input columns into one Features vector for the trainer", "Joins two CSV files", "Copies the label", "Adds rows"], "answer": 0, "explain": "Trainers read Label and Features." },
  { "q": "Which call trains the model?", "options": ["`pipeline.Fit(data)`", "`pipeline.Train()`", "`mlContext.Model.Save()`", "`predictor.Predict()`"], "answer": 0, "explain": "It returns an ITransformer." },
  { "q": "Why does `GradePrediction` have `[ColumnName(\"Score\")]`?", "options": ["A regression trainer writes its prediction to the Score column", "To rename the CSV header", "To mark the label", "To set the random seed"], "answer": 0, "explain": "Score is the raw output." },
  { "q": "With 66 rows and `testFraction: 0.2`, about how many rows are held out for testing?", "options": ["13", "20", "53", "66"], "answer": 0, "explain": "0.2 × 66 ≈ 13." },
  { "q": "In `mlnet regression ... --label-col 6`, which column is the label?", "options": ["The seventh column", "The sixth column", "Column named 6", "The last six columns"], "answer": 0, "explain": "Zero-based." },
  { "q": "What does `--train-time 60` set?", "options": ["How many seconds AutoML spends exploring models", "The number of epochs", "The test fraction", "The timeout for predictions"], "answer": 0, "explain": "Longer for larger datasets." },
  { "type": "match", "q": "Match each call to its step.", "pairs": [["`LoadFromTextFile<T>`", "load data"], ["`Fit`", "train"], ["`Regression.Evaluate`", "evaluate"], ["`CreatePredictionEngine`", "predict one row"]], "explain": "The StudentGradePrediction lab." }
]
```
