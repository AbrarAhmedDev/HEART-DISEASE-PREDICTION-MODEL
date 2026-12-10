
import pandas as pd
import joblib
from pathlib import Path

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.neural_network import MLPClassifier

print("Loading Cardiovascular Disease Dataset...")

BASE_DIR = Path(__file__).resolve().parent

dataset_path = BASE_DIR / "dataset" / "cardio_train.csv"
model_dir = BASE_DIR / "models"

model_dir.mkdir(exist_ok=True)

df = pd.read_csv(dataset_path, sep=";")

print("Dataset Shape:", df.shape)

df = df.drop(columns=["id"], errors="ignore")
df = df.dropna()

df["age"] = df["age"] / 365.25

X = df.drop("cardio", axis=1)
y = df["cardio"]

print("\nFeatures:", X.shape)
print("Target:", y.shape)

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

print("\nTraining Records:", len(X_train))
print("Testing Records:", len(X_test))

model = Pipeline([
    ("scaler", StandardScaler()),

    ("ann", MLPClassifier(
        hidden_layer_sizes=(64, 32),
        activation="relu",
        solver="adam",
        alpha=0.001,
        learning_rate_init=0.001,
        max_iter=500,
        early_stopping=True,
        validation_fraction=0.1,
        n_iter_no_change=20,
        random_state=42
    ))
])

print("\nTraining Artificial Neural Network...")

model.fit(X_train, y_train)

joblib.dump(
    model,
    model_dir / "ann_model.pkl"
)

joblib.dump(
    {
        "X_test": X_test,
        "y_test": y_test
    },
    model_dir / "ann_test_data.pkl"
)

print("\nTraining Completed Successfully!")
print("ANN Model Saved Successfully!")
print("Test Data Saved Successfully!")

print("\nTraining Iterations:", model.named_steps["ann"].n_iter_)
print("Training Accuracy:", model.score(X_train, y_train))
print("Testing Accuracy:", model.score(X_test, y_test))
